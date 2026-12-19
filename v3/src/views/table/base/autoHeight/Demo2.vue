<template>
  <div>
    <div style="overflow: hidden; height: 500px">
      <vxe-table
        border
        height="40%"
        :data="tableData1">
        <vxe-column type="seq" width="70"></vxe-column>
        <vxe-column field="name" title="姓名"></vxe-column>
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="age" title="年龄"></vxe-column>
        <vxe-column field="address" title="地址" show-overflow></vxe-column>
      </vxe-table>
      <vxe-table
        border
        height="60%"
        :data="tableData2">
        <vxe-column type="seq" width="70" fixed="left"></vxe-column>
        <vxe-column field="name" title="姓名" width="300"></vxe-column>
        <vxe-column field="sex" title="性别" width="300"></vxe-column>
        <vxe-column field="age" title="年龄" width="300"></vxe-column>
        <vxe-column field="date13" title="日期" width="300"></vxe-column>
        <vxe-column field="address" title="地址" width="200" fixed="right" show-overflow></vxe-column>
      </vxe-table>
    </div>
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
    const tableData1: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const tableData2: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    return {
      tableData1,
      tableData2
    }
  }
})
</script>
