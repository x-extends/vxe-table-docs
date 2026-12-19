<template>
  <div>
    <vxe-table
      border
      :data="tableData">
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="role" title="岗位" min-width="140" max-width="200"></vxe-column>
      <vxe-column field="sex" title="性别" min-width="120" max-width="200"></vxe-column>
      <vxe-column field="age" title="年龄" min-width="120" max-width="200"></vxe-column>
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
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' }
    ]

    return {
      tableData
    }
  }
})
</script>
