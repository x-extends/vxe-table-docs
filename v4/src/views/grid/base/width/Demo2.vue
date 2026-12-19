<template>
  <div>
    <vxe-button @click="changeNameWidth(300)">修改name=300宽度</vxe-button>
    <vxe-button @click="changeNameWidth(400)">修改name=400宽度</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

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
  border: true,
  columns: [
    { type: 'seq' },
    { field: 'name', title: '姓名', width: 200 },
    { field: 'role', title: '岗位' },
    { field: 'sex', title: '性别', width: 140 },
    { field: 'date', title: '日期' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' }
  ]
})

const changeNameWidth = (width: number) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.setColumnWidth('name', width)
  }
}
</script>
