<template>
  <div>
    <vxe-button status="primary" @click="addEvent">新增（顶部）</vxe-button>
    <vxe-button status="primary" @click="pushEvent">新增（尾部）</vxe-button>
    <vxe-button status="primary" @click="insertEvent">新增（第三行插入）</vxe-button>
    <vxe-button status="success" @click="getInsertEvent">获取新增的数据</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, nextTick, reactive } from 'vue'
import { VxeUI, VxeGridProps, VxeGridInstance, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const insertRecords: RowVO[] = []

const gridOptions = reactive<VxeWithRequired<VxeGridProps<RowVO>, 'data'>>({
  border: true,
  showOverflow: true,
  height: 400,
  rowConfig: {
    keyField: 'id'
  },
  editConfig: {
    trigger: 'click',
    mode: 'cell'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', editRender: { name: 'input' } },
    { field: 'sex', title: '性别', editRender: { name: 'input' } },
    { field: 'age', title: '年龄', editRender: { name: 'input' } }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ]
})

const addEvent = async () => {
  const $grid = gridRef.value
  if ($grid) {
    const record = {
      name: `Name_${new Date().getTime()}`
    }
    const newRow = await $grid.createRow(record)
    gridOptions.data.unshift(newRow)
    insertRecords.push(newRow)
    await nextTick()
    // 激活不自动聚焦
    $grid.setEditRow(newRow)
    // 激活并自动聚焦
    // $grid.setEditRow(newRow, 'name')
    // 激活并自动聚焦
    // $grid.setEditCell(newRow, 'name')
  }
}

const pushEvent = async () => {
  const $grid = gridRef.value
  if ($grid) {
    const record = {
      name: `Name_${new Date().getTime()}`
    }
    const newRow = await $grid.createRow(record)
    gridOptions.data.push(newRow)
    insertRecords.push(newRow)
    await nextTick()
    // 激活并自动聚焦第一个可编辑列
    $grid.setEditRow(newRow, true)
  }
}

const insertEvent = async () => {
  const $grid = gridRef.value
  if ($grid) {
    const record = {
      name: `Name_${new Date().getTime()}`
    }
    const newRow = await $grid.createRow(record)
    gridOptions.data.splice(2, 0, newRow)
    insertRecords.push(newRow)
    await nextTick()
    $grid.setEditRow(newRow)
  }
}

const getInsertEvent = () => {
  VxeUI.modal.alert(`新增：${insertRecords.length} 行`)
}
</script>
