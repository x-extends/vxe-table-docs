<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="checked1" title="复选框1" width="100" :cell-render="hc1CellRender"></vxe-column>
      <vxe-column field="checked2" title="复选框2" width="100" :cell-render="hc2CellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  checked1: boolean
  checked2: boolean
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', checked1: false, checked2: false },
      { id: 10002, name: '李四2', role: '测试工程师', checked1: true, checked2: false },
      { id: 10003, name: '王五3', role: '产品经理', checked1: false, checked2: true }
    ]

    const hc1CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeCheckbox',
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change1', row, column.field, eventParams.value)
        }
      }
    }

    const hc2CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeCheckbox',
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change2', row, column.field, eventParams.value)
        }
      }
    }

    return {
      tableData,
      hc1CellRender,
      hc2CellRender
    }
  }
})
</script>
