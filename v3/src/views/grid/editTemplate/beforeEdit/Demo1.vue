<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @edit-disabled="editDisabledEvent">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>

      <template #edit_sex="{ row }">
        <vxe-input v-model="row.sex"></vxe-input>
      </template>

      <template #edit_age="{ row }">
        <vxe-input v-model="row.age"></vxe-input>
      </template>

      <template #edit_address="{ row }">
        <vxe-input v-model="row.address"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridProps } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell',
        beforeEditMethod ({ rowIndex }) {
          if (rowIndex === 1) {
            return false
          }
          return true
        }
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'edit_name' } },
        { field: 'sex', title: '性别', editRender: {}, slots: { edit: 'edit_sex' } },
        { field: 'age', title: '年龄', editRender: {}, slots: { edit: 'edit_age' } },
        { field: 'address', title: '地址', editRender: {}, slots: { edit: 'edit_address' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    editDisabledEvent () {
      VxeUI.modal.message({
        content: '禁止编辑',
        status: 'error'
      })
    }
  }
})
</script>
