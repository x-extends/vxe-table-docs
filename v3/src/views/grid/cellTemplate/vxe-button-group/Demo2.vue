<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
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
      columns: [],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师' },
        { id: 10002, name: '李四2', role: '测试工程师' },
        { id: 10003, name: '王五3', role: '产品经理' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    clickEvent  (params) {
      VxeUI.modal.message({
        content: `点击了 ${params.name}`,
        status: 'success'
      })
    }
  },
  created () {
    this.gridOptions.columns = [
      { type: 'seq', width: 70 },
      { field: 'name', title: '姓名', minWidth: 200 },
      {
        title: '按钮组',
        width: 200,
        slots: {
          default: () => {
            return <vxe-button-group mode="text" onClick={this.clickEvent}>
              <vxe-button name="del">查看</vxe-button>
              <vxe-button status="error" name="error">删除</vxe-button>
            </vxe-button-group>
          }
        }
      }
    ]
  }
})
</script>
