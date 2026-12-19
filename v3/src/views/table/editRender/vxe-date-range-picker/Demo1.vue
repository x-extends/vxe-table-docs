<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="180" :edit-render="nameEditRender"></vxe-column>
      <vxe-column field="_startAndEnd" title="日期范围" width="320" :edit-render="startAndEndEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'
import { VxeInputProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  startDate: string
  endDate: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', startDate: '', endDate: '', address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', startDate: '2025-09-01', endDate: '2025-10-10', address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', startDate: '2024-06-06', endDate: '2024-08-06', address: '深圳市南山区' }
    ]

    const nameEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeInput'
    }

    const startAndEndEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeDateRangePicker',
      startField: 'startDate',
      endField: 'endDate'
    }

    return {
      tableData,
      nameEditRender,
      startAndEndEditRender
    }
  }
})
</script>
