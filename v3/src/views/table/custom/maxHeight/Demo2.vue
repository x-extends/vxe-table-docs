<template>
  <div>
    <vxe-radio-group v-model="height">
      <vxe-radio-button checked-value="200" content="高度200"></vxe-radio-button>
      <vxe-radio-button checked-value="" content="不设置高度"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-radio-group v-model="customConfig.popupOptions.mode">
      <vxe-radio-button checked-value="inside" content="内部"></vxe-radio-button>
      <vxe-radio-button checked-value="outside" content="外部"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-toolbar ref="toolbarRef" custom></vxe-toolbar>
    <vxe-table
      ref="tableRef"
      border
      :height="height"
      :row-config="rowConfig"
      :column-config="columnConfig"
      :custom-config="customConfig"
      :data="tableData"
    >
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="attr1" title="Attr1"></vxe-column>
      <vxe-column field="attr2" title="Attr2"></vxe-column>
      <vxe-column field="attr3" title="Attr3"></vxe-column>
      <vxe-column field="attr4" title="Attr4"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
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
    const rowConfig: VxeTablePropTypes.RowConfig = {
      keyField: 'id'
    }

    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      resizable: true
    }

    const customConfig: VxeTablePropTypes.CustomConfig<RowVO> & Required<Pick<VxeTablePropTypes.CustomConfig, 'popupOptions'>> = {
      popupOptions: {
        mode: 'inside'
      }
    }

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' }
    ]

    return {
      height: '',
      rowConfig,
      columnConfig,
      customConfig,
      tableData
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
