<template>
  <div>
    <vxe-button @click="exportEvent">直接导出 HTML 文件</vxe-button>
    <vxe-table
      ref="tableRef"
      show-footer
      :export-config="{}"
      :footer-data="footerData"
      :data="tableData"
    >
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-colgroup title="分组1">
        <vxe-column field="name" title="姓名"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup title="分组2">
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="age" title="年龄" :formatter="ageFormatter" :footer-formatter="ageFooterFormatter"></vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import type { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const tableRef = ref<VxeTableInstance>()

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
])

const footerData = ref([
  { seq: '合计', sex: '666', age: '999' }
])

const ageFormatter: VxeColumnPropTypes.Formatter = ({ cellValue }) => {
  return `内容：${cellValue}`
}

const ageFooterFormatter: VxeColumnPropTypes.FooterFormatter = ({ itemValue }) => {
  return `尾部：${itemValue}`
}

const exportEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.exportData({
      type: 'html'
    })
  }
}
</script>
