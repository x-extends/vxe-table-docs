<template>
  <div>
    <vxe-button @click="exportEvent">导出</vxe-button>

    <vxe-table
      border
      show-footer
      ref="tableRef"
      :export-config="{}"
      :footer-data="footerData"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column
        field="age"
        title="年龄"
        :header-export-method="headerAgeExportMethod"
        :export-method="exportAgeMethod"
        :footer-export-method="footerAgeExportMethod">
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance, VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'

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

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '平均', age: '26' }
    ]

    const headerAgeExportMethod: VxeColumnPropTypes.HeaderExportMethod<RowVO> = ({ column }) => {
      return `自定义：${column.title}`
    }

    const exportAgeMethod: VxeColumnPropTypes.ExportMethod<RowVO> = ({ row }) => {
      return `自定义：${row.age}`
    }

    const footerAgeExportMethod: VxeColumnPropTypes.FooterExportMethod<RowVO> = ({ row }) => {
      return `平均：${row.age}`
    }

    return {
      tableData,
      footerData,
      headerAgeExportMethod,
      exportAgeMethod,
      footerAgeExportMethod
    }
  },
  methods: {
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.openExport()
      }
    }
  }
})
</script>
