<template>
  <div>
    <vxe-toolbar>
      <template #buttons>
        <vxe-button @click="sortEvent('name', 'asc')">Name 升序</vxe-button>
        <vxe-button @click="sortEvent('name', 'desc')">Name 降序</vxe-button>
        <vxe-button @click="clearSortEvent">清除排序</vxe-button>
      </template>
    </vxe-toolbar>

    <vxe-table
      border
      ref="tableRef"
      height="300"
      :row-config="{isHover: true}"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" sortable></vxe-column>
      <vxe-column field="role" title="岗位" sortable></vxe-column>
      <vxe-column field="age" title="年龄" sortable></vxe-column>
      <vxe-column field="num" title="字符串" sort-type="string" sortable></vxe-column>
      <vxe-column field="num2" title="数值" sort-type="number" sortable></vxe-column>
      <vxe-column field="num3" title="百分百" sort-type="number" sortable></vxe-column>
      <vxe-column field="address" title="地址" sortable></vxe-column>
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
  num: string
  num2: string
  num3: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, num: '3.8', num2: '3.8', num3: '9%', address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, num: '511', num2: '511', num3: '98.66%', address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, num: '12.8', num2: '12.8', num3: '25%', address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, num: '103', num2: '103', num3: '98%', address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, num: '56', num2: '56', num3: '99.71%', address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, num: '49', num2: '49', num3: '30.1%', address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, num: '400.9', num2: '400.9', num3: '30.5%', address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', num3: '100%', address: '上海市浦东新区' }
    ]

    return {
      tableData
    }
  },
  methods: {
    sortEvent  (field: VxeColumnPropTypes.Field, order: VxeTablePropTypes.SortOrder) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.sort({ field, order })
      }
    },
    clearSortEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.clearSort()
      }
    }
  }
})
</script>
