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
  num: number | null
}

export default Vue.extend({
  data () {
    const numCellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeRate',
      props: {
        disabled: true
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
        { field: 'num', title: '只读', width: 300, cellRender: numCellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', num: null },
        { id: 10002, name: '李四2', role: '测试工程师', num: 4 },
        { id: 10003, name: '王五3', role: '产品经理', num: 2 }
      ]
    }

    return {
      gridOptions,
      numCellRender
    }
  }
})
</script>
