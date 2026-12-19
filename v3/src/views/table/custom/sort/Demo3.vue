<template>
  <div>
    <vxe-radio-group v-model="customConfig.mode">
      <vxe-radio-button checked-value="" content="默认"></vxe-radio-button>
      <vxe-radio-button checked-value="modal" content="弹窗"></vxe-radio-button>
      <vxe-radio-button checked-value="drawer" content="抽屉"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-toolbar ref="toolbarRef" custom></vxe-toolbar>
    <vxe-table
      ref="tableRef"
      :column-config="columnConfig"
      :row-config="rowConfig"
      :custom-config="customConfig"
      :column-drag-config="columnDragConfig"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="90"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-colgroup field="group1" title="分组1">
        <vxe-column field="nickname" title="昵称"></vxe-column>
        <vxe-column field="role" title="role"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="group3" title="分组3">
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="attr1" title="Attr1"></vxe-column>
        <vxe-colgroup field="group4" title="分组4">
          <vxe-column field="age" title="年龄"></vxe-column>
          <vxe-column field="attr4" title="Attr4"></vxe-column>
          <vxe-column field="attr8" title="Attr8"></vxe-column>
        </vxe-colgroup>
      </vxe-colgroup>
      <vxe-column field="address" title="address"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes, VxeToolbarInstance, VxeTableInstance } from 'vxe-table'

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
      drag: true
    }

    const rowConfig: VxeTablePropTypes.RowConfig = {
    }

    const customConfig: VxeTablePropTypes.CustomConfig = {
      mode: '',
      allowVisible: false,
      allowFixed: false,
      allowResizable: false,
      allowSort: true,
      immediate: true
    }

    const columnDragConfig: VxeTablePropTypes.ColumnDragConfig<RowVO> = {
      isPeerDrag: true,
      isCrossDrag: true
    }

    return {
      tableData,
      columnConfig,
      rowConfig,
      customConfig,
      columnDragConfig
    }
  },
  mounted () {
    const $table = this.$refs.tableRef as VxeTableInstance
    const $toolbar = this.$refs.toolbarRef as VxeToolbarInstance
    if ($table && $toolbar) {
      $table.connect($toolbar)
    }
  }
})
</script>
