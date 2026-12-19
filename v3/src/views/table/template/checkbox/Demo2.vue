<template>
  <div>
    <vxe-table border :data="tableData">
      <vxe-column field="checked1" title="列1" width="60">
        <template #default="{ row }">
          <vxe-checkbox v-model="row.checked1"></vxe-checkbox>
        </template>
      </vxe-column>
      <vxe-column field="checked2" title="列2" width="100">
        <template #default="{ row }">
          <vxe-checkbox v-model="row.checked2"></vxe-checkbox>
          <vxe-checkbox v-model="row.checked3"></vxe-checkbox>
        </template>
      </vxe-column>
      <vxe-column field="name" title="姓名" width="160"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="num" title="Number"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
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
  num: number
  address: string
  checked1: boolean
  checked2: boolean
  checked3: boolean
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区', checked1: false, checked2: false, checked3: false },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区', checked1: false, checked2: false, checked3: false },
      { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '深圳市南山区', checked1: false, checked2: false, checked3: false }
    ]

    return {
      tableData
    }
  }
})
</script>
