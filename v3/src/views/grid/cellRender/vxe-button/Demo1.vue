<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-table'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: 'Name', minWidth: 200 },
        {
          title: '按钮',
          width: 200,
          cellRender: {
            name: 'VxeButton',
            props: {
              mode: 'text',
              content: '查看',
              status: 'primary'
            },
            events: {
              click (cellParams) {
                const { row } = cellParams
                VxeUI.modal.message({
                  content: `点击了按钮 ${row.name}`,
                  status: 'success'
                })
              }
            }
          }
        },
        {
          title: '下拉按钮',
          width: 200,
          cellRender: {
            name: 'VxeButton',
            props: {
              mode: 'text',
              content: '查看',
              status: 'primary',
              options: [
                { name: '1', content: '下拉按钮1', status: 'primary' },
                { name: '2', content: '下拉按钮2', status: 'error' },
                { name: '3', content: '下拉按钮3' }
              ]
            },
            events: {
              click (cellParams) {
                const { row } = cellParams
                VxeUI.modal.message({
                  content: `点击了按钮 ${row.name}`,
                  status: 'success'
                })
              },
              dropdownClick (cellParams) {
                const { row } = cellParams
                VxeUI.modal.message({
                  content: `点击了下拉按钮 ${row.name}`,
                  status: 'success'
                })
              }
            }
          }
        }
      ],
      data: [
        { id: 10001, name: 'Test1', role: 'Develop' },
        { id: 10002, name: 'Test2', role: 'Test' },
        { id: 10003, name: 'Test3', role: 'PM' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
