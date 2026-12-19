<template>
  <div>
    <vxe-button @click="setMerge1">设置合并1</vxe-button>
    <vxe-button @click="setMerge2">设置合并2</vxe-button>

    <vxe-table
      border
      show-footer
      height="400"
      :merge-footer-items="mergeFooterItems"
      :footer-data="footerData"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" sortable></vxe-column>
      <vxe-column field="role" title="岗位" sortable></vxe-column>
      <vxe-column field="rate" title="Rate" footer-align="center"></vxe-column>
      <vxe-column field="age" title="年龄" footer-align="center"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
    ]

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '平均', name: '合并了', role: '33', rate: '56' },
      { seq: '和值', name: 'aa', role: 'bb', rate: '合并了' }
    ]

    const mergeFooterItems: VxeTablePropTypes.MergeFooterItems = [
      { row: 0, col: 1, rowspan: 1, colspan: 3 },
      { row: 1, col: 3, rowspan: 1, colspan: 2 }
    ]

    return {
      tableData,
      footerData,
      mergeFooterItems
    }
  },
  methods: {
    setMerge1 () {
      this.mergeFooterItems = [
        { row: 0, col: 2, rowspan: 1, colspan: 2 }
      ]
    },
    setMerge2 () {
      this.mergeFooterItems = [
        { row: 0, col: 1, rowspan: 1, colspan: 3 },
        { row: 1, col: 3, rowspan: 1, colspan: 2 }
      ]
    }
  }
})
</script>
