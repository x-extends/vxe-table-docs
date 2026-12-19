<template>
  <div>
    <vxe-table
      height="400"
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70" fixed="left"></vxe-column>
      <vxe-column type="expand" width="60" fixed="left">
        <template #content="{ row }">
          <div>Name：{{ row.name }}</div>
          <div>Role：{{ row.role }}</div>
          <div>Age：{{ row.age }}</div>
          <div>Sex：{{ row.sex }}</div>
          <div>Address：{{ row.address }}</div>
        </template>
      </vxe-column>
      <vxe-column field="name" title="姓名" minWidth="400"></vxe-column>
      <vxe-column field="role" title="岗位" minWidth="300"></vxe-column>
      <vxe-column field="sex" title="性别" minWidth="200"></vxe-column>
      <vxe-column field="age" title="年龄" minWidth="200"></vxe-column>
      <vxe-column field="address" title="地址" minWidth="200" fixed="right"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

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
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 48, address: '深圳市南山区' },
      { id: 10005, name: '张三5', role: '设计师', sex: '女', age: 52, address: '广州市天河区' },
      { id: 10006, name: '李四6', role: '开发工程师', sex: '男', age: 57, address: '深圳市南山区' },
      { id: 10007, name: '王五7', role: '产品经理', sex: '男', age: 24, address: '广州市天河区' },
      { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 42, address: '深圳市南山区' },
      { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10010, name: '李四10', role: '开发工程师', sex: '女', age: 36, address: '上海市浦东新区' }
    ]

    return {
      tableData
    }
  }
})
</script>
