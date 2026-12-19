<template>
  <div>
    <vxe-button @click="printEvent">同时打印2张表</vxe-button>

    <vxe-table
      border
      show-footer
      height="300"
      ref="table1Ref"
      :footer-data="footerData1"
      :data="tableData1">
      <vxe-column field="id" title="ID" width="60"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>

    <vxe-table
      border
      show-footer
      height="300"
      ref="table2Ref"
      :footer-data="footerData2"
      :data="tableData2">
      <vxe-column field="id" title="ID" width="60"></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  age: number
  sex: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData1: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]
    const footerData1 = [
      { id: '合计', name: '666', sex: '999', address: '888' }
    ]

    const tableData2 : RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' },
      { id: 10005, name: '张三5', role: '产品经理', sex: '男', age: 29, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 38, address: '深圳市南山区' }
    ]
    const footerData2 = [
      { id: '合计', role: '555', age: '999' },
      { id: '平均', role: '555', age: '333' }
    ]

    return {
      tableData1,
      footerData1,
      tableData2,
      footerData2
    }
  },
  methods: {
    async printEvent () {
      const $table1 = this.$refs.table1Ref as VxeTableInstance<RowVO>
      const $table2 = this.$refs.table1Ref as VxeTableInstance<RowVO>
      if ($table1 && $table2) {
        const printRest1 = await $table1.getPrintHtml()
        const printRest2 = await $table2.getPrintHtml()
        VxeUI.print({
          title: '打印多张表',
          showPageNumber: true,
          pageBreaks: [
            {
              headerHtml: '<div style="text-align: center;font-size: 28px;">第一张表</div>',
              bodyHtml: printRest1.html
            },
            {
              headerHtml: '<div style="text-align: center;font-size: 28px;">第二张表</div>',
              bodyHtml: printRest2.html
            }
          ]
        })
      }
    }
  }
})
</script>
