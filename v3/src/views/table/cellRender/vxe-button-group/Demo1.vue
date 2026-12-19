<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column title="按钮组" width="200" :cell-render="btnGroupCellRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师' },
      { id: 10002, name: '李四2', role: '测试工程师' },
      { id: 10003, name: '王五3', role: '产品经理' }
    ]

    const btnGroupCellRender: VxeColumnPropTypes.CellRender<RowVO> = {
      name: 'VxeButtonGroup',
      props: {
        mode: 'text'
      },
      options: [
        { content: '查看', name: 'view' },
        { content: '删除', status: 'error', name: 'del' }
      ],
      events: {
        click (cellParams, params) {
          VxeUI.modal.message({
            content: `点击了 ${params.name}`,
            status: 'success'
          })
        }
      }
    }

    return {
      tableData,
      btnGroupCellRender
    }
  }
})
</script>
