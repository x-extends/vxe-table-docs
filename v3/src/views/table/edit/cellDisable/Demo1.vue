<template>
  <div>
    <vxe-table
      border
      showOverflow
      :edit-config="editConfig"
      :data="tableData"
      @edit-disabled="editDisabledEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="address" title="地址" :edit-render="{name: 'VxeInput'}"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTablePropTypes, VxeTableEvents } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const editConfig: VxeTablePropTypes.EditConfig<RowVO> = {
      trigger: 'click',
      mode: 'cell',
      beforeEditMethod ({ row }) {
        // name 为 'x' 开头的列禁止编辑
        if ((row.name || '').indexOf('x') === 0) {
          return false
        }
        // age 小于 27 的列禁止编辑
        if (row.age < 27) {
          return false
        }
        // sex 值编辑为 1 的列禁止编辑
        if (row.sex === '女') {
          return false
        }
        return true
      }
    }

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
      { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
      { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' }
    ]

    return {
      editConfig,
      tableData
    }
  },
  methods: {
    editDisabledEvent ({ row, column }) {
      VxeUI.modal.message({
        content: '禁止编辑',
        status: 'error'
      })
      console.log('禁止编辑', column.field, row)
    }
  }
})
</script>
