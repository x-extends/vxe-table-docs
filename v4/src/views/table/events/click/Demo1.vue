<template>
  <div>
    <vxe-table
      :data="tableData"
      @cell-click="cellClickEvent"
      @cell-dblclick="cellDblclickEvent"
    >
      <vxe-column type="seq" title="序号" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeTableEvents } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
])

const cellClickEvent: VxeTableEvents.CellClick<RowVO> = ({ row, column }) => {
  console.log(`单击行：${row.id} 单击列：${column.title}`)
}

const cellDblclickEvent: VxeTableEvents.CellClick<RowVO> = ({ row, column }) => {
  console.log(`双击行：${row.id} 双击列：${column.title}`)
}
</script>
