<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="num" title="只读" width="300" :cell-render="numCellRender"></vxe-column>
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
  num: number | null
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', num: null },
      { id: 10002, name: '李四2', role: '测试工程师', num: 4 },
      { id: 10003, name: '王五3', role: '产品经理', num: 2 }
    ]

    const numCellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeSlider',
      props: {
        readonly: true
      }
    }

    return {
      tableData,
      numCellRender
    }
  }
})
</script>
