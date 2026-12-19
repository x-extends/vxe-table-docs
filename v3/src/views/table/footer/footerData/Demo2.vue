<template>
  <div>
    <vxe-table
      border
      show-overflow
      show-footer
      height="400"
      :loading="loading"
      :data="tableData"
      :footer-data="footerData">
      <vxe-column field="seq" type="seq" width="70" fixed="left"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="400"></vxe-column>
      <vxe-column field="role" title="岗位" width="300"></vxe-column>
      <vxe-column field="sex" title="性别" width="100"></vxe-column>
      <vxe-column field="num" title="数量" width="150"></vxe-column>
      <vxe-column field="address" title="地址" min-width="300"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: string
  name: string
  role: string
  sex: string
  num: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = []

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', num: '-' },
      { seq: '平均', num: '-' }
    ]

    return {
      loading: false,
      tableData,
      footerData
    }
  },
  methods: {
    // 模拟后端接口
    loadList () {
      this.loading = true
      setTimeout(() => {
        this.tableData = [
          { id: '10001', name: '张三1', role: '开发工程师', sex: '男', num: '28', address: '上海市浦东新区' },
          { id: '10002', name: '李四2', role: '测试工程师', sex: '女', num: '22', address: '广州市天河区' },
          { id: '10003', name: '王五3', role: '产品经理', sex: '男', num: '32', address: '深圳市南山区' },
          { id: '10004', name: '赵六4', role: '设计师', sex: '女', num: '24', address: '深圳市南山区' },
          { id: '10005', name: '张三5', role: '开发工程师', sex: '男', num: '42', address: '广州市天河区' },
          { id: '10006', name: '李四6', role: '测试工程师', sex: '女', num: '39', address: '深圳市南山区' },
          { id: '10007', name: '王五7', role: '开发工程师', sex: '男', num: '46', address: '深圳市南山区' },
          { id: '10008', name: '赵六8', role: '产品经理', sex: '女', num: '49', address: '广州市天河区' }
        ]
        this.footerData = [
          { seq: '合计', num: '￥282' },
          { seq: '平均', num: '2.88 元' }
        ]
        this.loading = false
      }, 3000)
    }
  },
  created () {
    this.loadList()
  }
})
</script>
