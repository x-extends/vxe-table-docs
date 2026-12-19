<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="editConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="不会自动聚焦" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="role" title="设置true自动聚焦" :edit-render="{autoFocus: true}">
        <template #edit="{ row }">
          <vxe-input v-model="row.role"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="sex" title="设置css选择器自动聚焦" :edit-render="{autoFocus: '.my-input .vxe-input--inner'}">
        <template #edit="{ row }">
          <vxe-input v-model="row.sex" class="my-input"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="age" title="设置css选择器自动聚焦" :edit-render="{autoFocus: '.my-input'}">
        <template #edit="{ row }">
          <input v-model="row.age" class="my-input" type="text" style="width: 100%">
        </template>
      </vxe-column>
      <vxe-column field="address" title="设置css选择器自动聚焦" :edit-render="{autoFocus: 'input'}">
        <template #edit="{ row }">
          <input v-model="row.address" type="text" style="width: 100%">
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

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
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const editConfig: VxeTablePropTypes.EditConfig = {
      trigger: 'click',
      mode: 'cell'
    }

    return {
      tableData,
      editConfig
    }
  }
})
</script>
