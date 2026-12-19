<template>
  <div>
    <vxe-table
      border
      :row-config="{keyField: 'id', isHover: true}"
      :data="tableData"
      :checkbox-config="{checkRowKeys: defaultSelecteRowKeys}"
      :radio-config="{labelField: 'name'}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column field="id" title="ID"></vxe-column>
      <vxe-column type="radio" width="300" title="姓名"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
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
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' }
    ]

    return {
      defaultSelecteRowKeys: [10002, 10003],
      tableData
    }
  }
})
</script>
