<template>
  <div>
    <vxe-table
      height="400"
      :show-overflow="false"
      :cell-config="cellConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="role" title="列头自动换行列头自动换行" width="120"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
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
      { id: 10002, name: '内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行 内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行', role: '设计师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: 'PM PM PM PM PM PM PM PM PM PM PM PM PM PM PM PM PM PMPM PM PM', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '测试工程师', sex: '女', age: 24, address: '深圳市南山区' },
      { id: 10005, name: '内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行 内容自动换行内容自动换行内容自动换行内容自动换行自动换行内容自动换行自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行自动换行内容自动换行自动换行内容自动换行', role: '设计师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10006, name: '王五3', role: 'DevelopDevelopDevel opDevelop DevelopDevelop DevelopDevelopDevelopDevelop DevelopDevelop DevelopDevelop DevelopDevelop DevelopDevelop', sex: '男', age: 32, address: '深圳市南山区' }
    ]

    const cellConfig: VxeTablePropTypes.CellConfig = {
      maxHeight: 100
    }

    return {
      tableData,
      cellConfig
    }
  }
})
</script>
