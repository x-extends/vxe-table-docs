<template>
  <div>
    <vxe-table
      border
      height="400"
      :data="tableData">
      <vxe-column field="id" title="ID" width="100"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="400" ></vxe-column>
      <vxe-colgroup title="分组1">
        <vxe-column field="sex" title="性别" min-width="200" :filters="sexOptions" :filter-multiple="false"></vxe-column>
        <vxe-column field="age" title="年龄" min-width="250" :filters="ageOptions"></vxe-column>
      </vxe-colgroup>
      <vxe-column field="attr1" title="Attr1" min-width="400"></vxe-column>
      <vxe-column field="time" title="Time" width="300"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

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
      { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 24, address: '深圳市南山区' }
    ]

    const sexOptions: VxeColumnPropTypes.Filters = [
      { label: '男', value: '男' },
      { label: '女', value: '女' }
    ]

    const ageOptions: VxeColumnPropTypes.Filters = [
      { label: '28', value: 28 },
      { label: '22', value: 22, checked: true },
      { label: '38', value: 38 }
    ]
    return {
      tableData,
      sexOptions,
      ageOptions
    }
  }
})
</script>
