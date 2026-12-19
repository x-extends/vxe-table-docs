<template>
  <div>
    <vxe-button @click="loadList1">修改数据1</vxe-button>
    <vxe-button @click="loadList2">修改数据2</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions" v-on="gridEvents">
      <template #expand_content="{ row }">
        <div>Name：{{ row.name }}</div>
        <div>Age：{{ row.age }}</div>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridProps, VxeGridInstance, VxeGridListeners } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  loading: false,
  height: 500,
  rowConfig: {
    keyField: 'id'
  },
  columns: [
    { type: 'seq', width: 70 },
    { type: 'expand', width: 80, slots: { content: 'expand_content' } },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ]
})

const gridEvents: VxeGridListeners = {
  dataChange () {
    const $grid = gridRef.value
    if ($grid) {
      $grid.setAllRowExpand(true)
    }
  }
}

const loadList1 = () => {
  gridOptions.loading = true
  setTimeout(() => {
    gridOptions.data = [
      { id: 10010, name: '李四10', role: '设计师', sex: '女', age: 33, address: '上海市浦东新区' },
      { id: 10020, name: '赵六20', role: '产品经理', sex: '男', age: 44, address: '深圳市南山区' }
    ]
    gridOptions.loading = false
  }, 100)
}

const loadList2 = () => {
  gridOptions.loading = true
  setTimeout(() => {
    gridOptions.data = [
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, address: '上海市浦东新区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 56, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 36, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '产品经理', sex: '男', age: 36, address: '广州市天河区' },
      { id: 10007, name: '王五7', role: '开发工程师', sex: '女', age: 18, address: '深圳市南山区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', age: 22, address: '上海市浦东新区' },
      { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 36, address: '广州市天河区' }
    ]
    gridOptions.loading = false
  }, 100)
}
</script>
