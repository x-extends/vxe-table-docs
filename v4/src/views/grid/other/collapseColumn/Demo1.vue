<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #g1_header="{ column }">
        <vxe-button mode="text" :icon="showGroup1 ? 'vxe-icon-square-minus' : 'vxe-icon-square-plus'" @click="handleGroup1"></vxe-button>
        <span>{{ column.title }}</span>
      </template>

      <template #g2_header="{ column }">
        <vxe-button mode="text" :icon="showGroup2 ? 'vxe-icon-square-minus' : 'vxe-icon-square-plus'" @click="handleGroup2"></vxe-button>
        <span>{{ column.title }}</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const showGroup1 = ref(true)
const showGroup2 = ref(true)

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  height: 400,
  columns: [
    { type: 'checkbox', width: 60 },
    {
      field: 'g1',
      title: '分组1',
      slots: {
        header: 'g1_header'
      },
      children: [
        { field: 'name', title: '姓名', width: 200 },
        { field: 'role', title: '岗位', width: 200 },
        { field: 'sex', title: '性别', width: 200 }
      ]
    },
    {
      field: 'g2',
      title: '分组2',
      slots: {
        header: 'g2_header'
      },
      children: [
        { field: 'age', title: '年龄', width: 200 },
        { field: 'rate', title: '费率', width: 200 },
        { field: 'address', title: '地址', width: 200 }
      ]
    }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
    { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
    { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
    { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
    { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
  ]
})

const handleGroup1 = () => {
  const $grid = gridRef.value
  if ($grid) {
    showGroup1.value = !showGroup1.value
    if (showGroup1.value) {
      $grid.showColumn(['role', 'sex'])
    } else {
      $grid.hideColumn(['role', 'sex'])
    }
  }
}

const handleGroup2 = () => {
  const $grid = gridRef.value
  if ($grid) {
    showGroup2.value = !showGroup2.value
    if (showGroup2.value) {
      $grid.showColumn(['rate', 'address'])
    } else {
      $grid.hideColumn(['rate', 'address'])
    }
  }
}
</script>
