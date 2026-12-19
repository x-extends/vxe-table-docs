<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #role_edit="{ row }">
        <vxe-input v-model="row.role"></vxe-input>
      </template>
      <template #sex_edit="{ row }">
        <vxe-input v-model="row.sex" class="my-input"></vxe-input>
      </template>
      <template #age_edit="{ row }">
        <input v-model="row.age" class="my-input" type="text" style="width: 100%">
      </template>
      <template #address_edit="{ row }">
        <input v-model="row.address" type="text" style="width: 100%">
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '不会自动聚焦', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'role', title: '设置true自动聚焦', editRender: { autoFocus: true }, slots: { edit: 'role_edit' } },
        { field: 'sex', title: '设置css选择器自动聚焦', editRender: { autoFocus: '.my-input .vxe-input--inner' }, slots: { edit: 'sex_edit' } },
        { field: 'age', title: '设置css选择器自动聚焦', editRender: { autoFocus: '.my-input' }, slots: { edit: 'age_edit' } },
        { field: 'address', title: '设置css选择器自动聚焦', editRender: { autoFocus: 'input' }, slots: { edit: 'address_edit' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
