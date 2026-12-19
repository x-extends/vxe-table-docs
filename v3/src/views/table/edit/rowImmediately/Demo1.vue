<template>
  <div>
    <vxe-table
      border
      show-overflow
      height="400"
      :data="tableData"
      :edit-config="{trigger: 'click', mode: 'row'}">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-colgroup title="统计信息">
        <vxe-column field="name" title="姓名" :edit-render="{name: 'VxeInput'}">
          <template #edit="{ row }">
            <vxe-input v-model="row.name"></vxe-input>
          </template>
        </vxe-column>
        <vxe-column field="num1" title="Num1" :edit-render="{name: 'VxeNumberInput'}">
          <template #edit="{ row }">
            <vxe-number-input v-model="row.num1"></vxe-number-input>
          </template>
        </vxe-column>
        <vxe-column field="num2" title="Num2" :edit-render="{name: 'VxeNumberInput'}">
          <template #edit="{ row }">
            <vxe-number-input v-model="row.num2"></vxe-number-input>
          </template>
        </vxe-column>
        <vxe-column field="sum" title="合计">
          <template #default="{ row }">
            <span>￥{{ sumRowNum(row) }}</span>
          </template>
        </vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface RowVO {
  id: number
  name: string
  role: string
  age: number
  num1: number
  num2: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', age: 10, num1: 28, num2: 5, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', age: 34, num1: 22, num2: 4, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', age: 56, num1: 32, num2: 3, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', age: 45, num1: 24, num2: 1, address: '深圳市南山区' },
      { id: 10005, name: '张三5', role: '产品经理', age: 56, num1: 32, num2: 4, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', age: 45, num1: 24, num2: 1, address: '深圳市南山区' }
    ]

    return {
      tableData
    }
  },
  methods: {
    sumRowNum (row: RowVO) {
      return row.num1 + row.num2
    }
  }
})
</script>
