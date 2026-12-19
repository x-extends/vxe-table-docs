<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData"
    >
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="sex" title="性别" width="300" :cell-render="sexCellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string | string[] | null
}

const sexCellRender = reactive<VxeColumnPropTypes.CellRender>({
  name: 'FormatSelect',
  options: [
    { label: '女', value: '0' },
    { label: '男', value: '1' }
  ]
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: null },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '0' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '1' },
  { id: 10004, name: '赵六4', role: '测试工程师', sex: ['1'] },
  { id: 10005, name: '张三5', role: '开发工程师', sex: ['1', '0'] }
])
</script>
