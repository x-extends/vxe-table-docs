<template>
  <div>
    <p>
      <vxe-button @click="toggleSelectRow(tableData[0])">设置第一行选中</vxe-button>
      <vxe-button @click="toggleSelectRow(tableData[1])">切换第二行选中</vxe-button>
      <vxe-button @click="setSelectRow([tableData[2], tableData[3]], true)">设置第三、四行选中</vxe-button>
      <vxe-button @click="selectAllEvent">设置所有行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">清除所有行选中</vxe-button>
    </p>

    <vxe-table
      border
      height="500"
      ref="tableRef"
      :data="tableData"
      :checkbox-config="checkboxConfig">
      <vxe-column type="checkbox" title="All"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址" show-overflow></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '测试工程师', sex: '女', age: 38, address: '深圳市南山区' },
      { id: 10007, name: '王五7', role: '开发工程师', sex: '女', age: 29, address: '深圳市南山区' }
    ]

    const checkboxConfig: VxeTablePropTypes.CheckboxConfig<RowVO> = {
      labelField: 'name',
      checkMethod: ({ row }) => {
        return row.age > 26
      }
    }

    return {
      tableData,
      checkboxConfig
    }
  },
  methods: {
    toggleSelectRow (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.toggleCheckboxRow(row)
      }
    },
    setSelectRow (rows: RowVO[], checked: boolean) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.setCheckboxRow(rows, checked)
      }
    },
    selectAllEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.setAllCheckboxRow(true)
      }
    },
    clearSelectEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.clearCheckboxRow()
      }
    }
  }
})
</script>
