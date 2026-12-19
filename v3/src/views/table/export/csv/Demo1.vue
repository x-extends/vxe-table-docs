<template>
  <div>
    <vxe-button @click="exportEvent">直接导出 CSV 文件</vxe-button>
    <vxe-table
      show-footer
      ref="tableRef"
      :export-config="{}"
      :footer-data="footerData"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄" :formatter="ageFormatter" :footer-formatter="ageFooterFormatter"></vxe-column>
      <vxe-column field="no1" title="NO1"></vxe-column>
      <vxe-column field="no2" title="NO2" cell-type="string"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  no1: string
  no2: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, no1: '028', no2: '028' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 32, no1: '220', no2: '220' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 44, no1: '003200', no2: '003200' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 36, no1: '02040', no2: '02040' }
    ]

    const footerData = [
      { seq: '合计', sex: '666', age: '999' }
    ]

    return {
      tableData,
      footerData
    }
  },
  methods: {
    ageFormatter ({ cellValue }) {
      return `内容：${cellValue}`
    },
    ageFooterFormatter ({ itemValue }) {
      return `尾部：${itemValue}`
    },
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.exportData({
          type: 'csv'
        })
      }
    }
  }
})
</script>
