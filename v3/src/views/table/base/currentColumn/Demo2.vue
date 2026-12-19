<template>
  <div>
    <vxe-table
      border
      :column-config="columnConfig"
      :current-column-config="currentColumnConfig"
      :data="tableData"
      @current-column-disabled="currentColumnDisabledEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址" show-overflow></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeTablePropTypes } from 'vxe-table'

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
    const columnConfig: VxeTablePropTypes.ColumnConfig<RowVO> = {
      isCurrent: true,
      isHover: true
    }

    const currentColumnConfig: VxeTablePropTypes.CurrentColumnConfig<RowVO> = {
      beforeSelectMethod ({ column }) {
        if (column.field === 'age') {
          return false
        }
        return true
      }
    }

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
    ]

    return {
      columnConfig,
      currentColumnConfig,
      tableData
    }
  },
  methods: {
    currentColumnDisabledEvent () {
      VxeUI.modal.message({
        content: '禁止选中',
        status: 'error'
      })
    }
  }
})
</script>
