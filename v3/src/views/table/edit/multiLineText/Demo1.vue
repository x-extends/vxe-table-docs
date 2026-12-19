<template>
  <div>
    <vxe-table
      border
      show-overflow
      :column-config="columnConfig"
      :cell-config="cellConfig"
      :row-config="rowConfig"
      :resizable-config="resizableConfig"
      :edit-config="editConfig"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" :padding="false" vertical-align="top" :edit-render="{name: 'textarea'}" row-resize></vxe-column>
      <vxe-column field="address" title="地址" :padding="false" vertical-align="top" :edit-render="{name: 'textarea'}"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      resizable: true
    }

    const resizableConfig: VxeTablePropTypes.ResizableConfig = {
      isDblclickAutoWidth: true,
      isDblclickAutoHeight: true
    }

    const rowConfig: VxeTablePropTypes.RowConfig = {
      resizable: true
    }

    const cellConfig: VxeTablePropTypes.CellConfig = {
      height: 100
    }

    const editConfig: VxeTablePropTypes.EditConfig = {
      trigger: 'click',
      mode: 'cell'
    }

    return {
      tableData,
      columnConfig,
      resizableConfig,
      rowConfig,
      cellConfig,
      editConfig
    }
  }
})
</script>
