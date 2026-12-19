<template>
  <div>
    <vxe-button @click="exportEvent">直接导出</vxe-button>
    <vxe-table
      ref="tableRef"
      :export-config="{}"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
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

    return {
      tableData
    }
  },
  methods: {
    exportEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      const list = [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '男', age: 32, address: '深圳市南山区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, address: '广州市天河区' },
        { id: 10007, name: '王五7', role: '开发工程师', sex: '男', age: 40, address: '深圳市南山区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', age: 43, address: '广州市天河区' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 39, address: '深圳市南山区' },
        { id: 10010, name: '李四10', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区' }
      ]
      if ($table) {
        $table.exportData({
          type: 'csv',
          data: list
        })
      }
    }
  }
})
</script>
