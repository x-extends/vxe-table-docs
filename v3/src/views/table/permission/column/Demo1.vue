<template>
  <div>
    <vxe-table
      border
      :height="400"
      :row-config="rowConfig"
      :column-config="columnConfig"
      :toolbar-config="toolbarConfig"
      :data="tableData"
    >
      <vxe-column field="checkbox" type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="nickname" title="昵称" permission-code="UserManagePage"></vxe-column>
      <vxe-column field="age" title="Age（无权限显示）" permission-code="UserDownloadPage"></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
      <vxe-column field="action" title="操作（无权限显示）" width="100" permission-code="CopyUserBtn1">
        <template #default>
          <vxe-button mode="text" status="error">删除</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes, VxeGridPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const rowConfig: VxeTablePropTypes.RowConfig = {
      isCurrent: true
    }

    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      resizable: true
    }

    const toolbarConfig: VxeGridPropTypes.ToolbarConfig = {
      custom: true
    }

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
      { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
      { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '深圳市南山区' },
      { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '深圳市南山区' },
      { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
      { id: 10009, name: '张三9', nickname: 'T9', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' },
      { id: 100010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '男', age: 35, address: '广州市天河区' }
    ]

    return {
      rowConfig,
      columnConfig,
      toolbarConfig,
      tableData
    }
  }
})
</script>
