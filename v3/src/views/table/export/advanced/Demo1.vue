<template>
  <div>
    <vxe-button @click="exportEvent">高级导出</vxe-button>
    <vxe-table
      border
      show-footer
      ref="tableRef"
      :merge-cells="mergeCells"
      :merge-footer-cells="mergeFooterCells"
      :export-config="exportConfig"
      :footer-data="footerData"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column type="checkbox" width="70"></vxe-column>
      <vxe-colgroup title="分组1">
        <vxe-column field="name" title="姓名"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup title="分组2">
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="age" title="年龄"></vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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

    const footerData = [
      { seq: '合计', sex: '666', age: '999' },
      { seq: '平均', sex: '888', age: '333' }
    ]

    const mergeCells: VxeTablePropTypes.MergeCells = [
      { row: 1, col: 2, colspan: 2, rowspan: 1 }
    ]

    const mergeFooterCells: VxeTablePropTypes.MergeFooterCells = [
      { row: 0, col: 2, colspan: 2, rowspan: 1 }
    ]

    const exportConfig: VxeTablePropTypes.ExportConfig = {
      filename () {
        return `导出文件名${Date.now()}`
      },
      sheetName () {
        return `导出标题${Date.now()}`
      }
    }

    return {
      tableData,
      footerData,
      exportConfig,
      mergeCells,
      mergeFooterCells
    }
  },
  methods: {
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.openExport()
      }
    }
  }
})
</script>
