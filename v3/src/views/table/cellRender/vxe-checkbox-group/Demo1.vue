<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="hobbyList1" title="只读" width="300" :cell-render="hobbyList1CellRender"></vxe-column>
      <vxe-column field="hobbyList2" title="编辑" width="300" :cell-render="hobbyList2CellRender"></vxe-column>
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
  hobbyList1: string[]
  hobbyList2: string[]
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', hobbyList1: [], hobbyList2: ['1', '2'] },
      { id: 10002, name: '李四2', role: '测试工程师', hobbyList1: ['2'], hobbyList2: [] },
      { id: 10003, name: '王五3', role: '产品经理', hobbyList1: ['1', '3'], hobbyList2: ['2'] }
    ]

    const hobbyList1CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeCheckboxGroup',
      props: {
        disabled: true
      },
      options: [
        { label: '爬山', value: '1' },
        { label: '游泳', value: '2' },
        { label: '干饭', value: '3' }
      ]
    }

    const hobbyList2CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeCheckboxGroup',
      options: [
        { label: '爬山', value: '1' },
        { label: '游泳', value: '2' },
        { label: '干饭', value: '3' }
      ],
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change', row, column.field, eventParams.value)
        }
      }
    }

    return {
      tableData,
      hobbyList1CellRender,
      hobbyList2CellRender
    }
  }
})
</script>
