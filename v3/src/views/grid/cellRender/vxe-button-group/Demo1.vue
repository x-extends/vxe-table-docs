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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: 'Name', minWidth: 200 },
        {
          title: '按钮组',
          width: 200,
          cellRender: {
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
        },
        {
          title: '下拉按钮组',
          width: 300,
          cellRender: {
            name: 'VxeButtonGroup',
            props: {
              mode: 'text'
            },
            options: [
              { content: '查看', name: 'view' },
              {
                content: '下拉按钮A',
                name: 'A',
                options: [
                  { name: 'A1', content: '下拉按钮1' },
                  { name: 'A2', content: '下拉按钮2' },
                  { name: 'A3', content: '下拉按钮3' }
                ]
              },
              {
                content: '下拉按钮B',
                status: 'error',
                name: 'B',
                options: [
                  { name: 'B1', content: '下拉按钮1', status: 'success' },
                  { name: 'B2', content: '下拉按钮2', status: 'primary' }
                ]
              }
            ],
            events: {
              click (cellParams, params) {
                VxeUI.modal.message({
                  content: `点击了 ${params.name}`,
                  status: 'success'
                })
              },
              dropdownClick (cellParams, params) {
                VxeUI.modal.message({
                  content: `点击了下拉按钮 ${params.name}`,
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
