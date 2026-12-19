<template>
  <div>
    <vxe-table
      border
      size="xlarge"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column type="radio" width="60"></vxe-column>
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="age" title="年龄" sortable></vxe-column>
      <vxe-column field="sex" title="性别" :filters="sexOptions"></vxe-column>
      <vxe-column field="sex2" title="Sex2" sortable :filters="sexOptions" :filter-multiple="false"></vxe-column>
      <vxe-column field="address" title="地址" show-overflow></vxe-column>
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
      { id: 10003, name: '王五3', role: '开发工程师', sex: '女', age: 23, address: '广州市天河区' }
    ]

    const sexOptions = [
      { value: '0', label: '女' },
      { value: '1', label: '男' }
    ]

    return {
      tableData,
      sexOptions
    }
  }
})
</script>
