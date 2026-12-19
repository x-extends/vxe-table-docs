<template>
  <div>
    <vxe-table border :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-colgroup field="group1" title="Group1">
        <template #title>
          <span style="color: blue;">分组：Group1</span>
        </template>

        <template #default>
          <vxe-column field="name" title="姓名" width="200" sortable>
            <template #title>
              <span style="color: red;">Name</span>
            </template>
          </vxe-column>
          <vxe-column field="sex" title="性别" :filter="sexOptions" sortable>
            <template #title>
              <span style="color: green;">Sex</span>
            </template>
          </vxe-column>
        </template>
      </vxe-colgroup>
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
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '深圳市南山区' }
    ]

    const sexOptions = [
      { label: '男', value: '1' },
      { label: '女', value: '0' }
    ]

    return {
      tableData,
      sexOptions
    }
  }
})
</script>
