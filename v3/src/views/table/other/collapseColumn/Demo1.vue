<template>
  <div>
    <vxe-table
      border
      height="400"
      ref="tableRef"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-colgroup field="g1" title="分组1">
        <template #header="{ column }">
          <vxe-button mode="text" :icon="showGroup1 ? 'vxe-icon-square-minus' : 'vxe-icon-square-plus'" @click="handleGroup1"></vxe-button>
          <span>{{ column.title }}</span>
        </template>

        <vxe-column field="name" title="姓名" width="200"></vxe-column>
        <vxe-column field="role" title="岗位" width="200"></vxe-column>
        <vxe-column field="sex" title="性别" width="200"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="g2" title="分组2">
        <template #header="{ column }">
          <vxe-button mode="text" :icon="showGroup2 ? 'vxe-icon-square-minus' : 'vxe-icon-square-plus'" @click="handleGroup2"></vxe-button>
          <span>{{ column.title }}</span>
        </template>

        <vxe-column field="age" title="年龄" width="200"></vxe-column>
        <vxe-column field="rate" title="Rate" width="200"></vxe-column>
        <vxe-column field="address" title="地址" width="200"></vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance } from 'vxe-table'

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
    const showGroup1 = true
    const showGroup2 = true

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
    ]

    return {
      tableData,
      showGroup1,
      showGroup2
    }
  },
  methods: {
    handleGroup1 () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        this.showGroup1 = !this.showGroup1
        if (this.showGroup1) {
          $table.showColumn(['role', 'sex'])
        } else {
          $table.hideColumn(['role', 'sex'])
        }
      }
    },
    handleGroup2 () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        this.showGroup2 = !this.showGroup2
        if (this.showGroup2) {
          $table.showColumn(['rate', 'address'])
        } else {
          $table.hideColumn(['rate', 'address'])
        }
      }
    }
  }
})
</script>
