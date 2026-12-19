<template>
  <div>
    <vxe-button @click="selectRowEvent(tableData[1], true)">选中第二行</vxe-button>
    <vxe-button @click="selectRowEvent(tableData[1], false)">取消选中第二行</vxe-button>

    <vxe-table ref="tableRef" border :data="tableData">
      <vxe-column type="checkbox" width="80">
        <template #title="{ checked, indeterminate }">
          <span class="custom-checkbox" @click.stop="toggleAllCheckboxEvent">
            <i v-if="indeterminate" class="vxe-icon-square-minus"></i>
            <i v-else-if="checked" class="vxe-icon-square-checked"></i>
            <i v-else class="vxe-icon-checkbox-unchecked"></i>
          </span>
        </template>
        <template #checkbox="{ row, checked, indeterminate }">
          <span class="custom-checkbox" @click.stop="toggleCheckboxEvent(row)">
            <i v-if="indeterminate" class="vxe-icon-square-minus"></i>
            <i v-else-if="checked" class="vxe-icon-square-checked"></i>
            <i v-else class="vxe-icon-checkbox-unchecked"></i>
          </span>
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
import type { VxeTableInstance } from 'vxe-table'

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

    return {
      tableData
    }
  },
  methods: {
    toggleAllCheckboxEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.toggleAllCheckboxRow()
      }
    },
    toggleCheckboxEvent (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.toggleCheckboxRow(row)
      }
    },
    selectRowEvent (row: RowVO, checked: boolean) {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.setCheckboxRow(row, checked)
      }
    }
  }
})
</script>
