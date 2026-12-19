<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  flag1: boolean
  flag2: boolean
}

export default Vue.extend({
  data () {
    const flag1CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeSwitch',
      props: {
        disabled: true
      }
    }

    const flag2CellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeSwitch',
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change2', row, column.field, eventParams.value)
        }
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'flag1', title: '只读', width: 120, cellRender: flag1CellRender },
        { field: 'flag2', title: '可编辑', width: 120, cellRender: flag2CellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', flag1: false, flag2: false },
        { id: 10002, name: '李四2', role: '测试工程师', flag1: true, flag2: true },
        { id: 10003, name: '王五3', role: '产品经理', flag1: false, flag2: false }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
