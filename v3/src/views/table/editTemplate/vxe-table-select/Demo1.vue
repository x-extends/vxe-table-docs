<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="editConfig"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200" :edit-render="{autoFocus: 'input'}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="currUser" title="下拉表格单选" width="200" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-table-select v-model="row.currUser" :options="currUserOptions" :columns="currUserColumns"></vxe-table-select>
        </template>
        <template #default="{ row }">
          <span>{{ formatCurrUserLabel(row.currUser) }}</span>
        </template>
      </vxe-column>
      <vxe-column field="currUserList" title="下拉表格多选" width="200" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-table-select v-model="row.currUserList" :options="currUserListOptions" :columns="currUserListColumns" multiple></vxe-table-select>
        </template>
        <template #default="{ row }">
          <span>{{ formatCurrUserListLabel(row.currUserList) }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableSelectPropTypes } from 'vxe-pc-ui'
import { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  currUser: number | null
  currUserList: number[]
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', currUser: null, currUserList: [] },
      { id: 10002, name: '李四2', role: '测试工程师', currUser: 10002, currUserList: [10001] },
      { id: 10003, name: '王五3', role: '产品经理', currUser: null, currUserList: [10001, 10004] }
    ]

    const editConfig: VxeTablePropTypes.EditConfig<RowVO> = {
      mode: 'row',
      trigger: 'click'
    }

    const currUserColumns: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: 'Name' },
      { field: 'role', title: 'Role' },
      { field: 'sex', title: 'Sex' },
      { field: 'address', title: 'Address' }
    ]
    const currUserOptions: VxeTableSelectPropTypes.Options = [
      { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const currUserListColumns: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: 'Name' },
      { field: 'role', title: 'Role' },
      { field: 'sex', title: 'Sex' },
      { field: 'address', title: 'Address' }
    ]
    const currUserListOptions: VxeTableSelectPropTypes.Options = [
      { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    return {
      tableData,
      editConfig,
      currUserColumns,
      currUserOptions,
      currUserListColumns,
      currUserListOptions
    }
  },
  methods: {
    formatCurrUserLabel (val: string) {
      const item = this.currUserOptions.find(item => item.value === val)
      return item ? item.label : val
    },
    formatCurrUserListLabel (vals: string[]) {
      if (vals) {
        return vals.map(val => {
          const item = this.currUserListOptions.find(item => item.value === val)
          return item ? item.label : val
        }).join(',')
      }
      return ''
    }
  }
})
</script>
