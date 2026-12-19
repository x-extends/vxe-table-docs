<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.name }}</span>
      </template>

      <template #currUser_edit="{ row }">
        <vxe-table-select v-model="row.currUser" :options="currUserOptions" :columns="currUserColumns"></vxe-table-select>
      </template>
      <template #currUser_default="{ row }">
        <span>{{ formatCurrUserLabel(row.currUser) }}</span>
      </template>

      <template #currUserList_edit="{ row }">
        <vxe-table-select v-model="row.currUserList" :options="currUserListOptions" :columns="currUserListColumns" multiple></vxe-table-select>
      </template>
      <template #currUserList_default="{ row }">
        <span>{{ formatCurrUserListLabel(row.currUserList) }}</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'
import type { VxeTableSelectPropTypes } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  currUser: number | null
  currUserList: number[]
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
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200, editRender: { autoFocus: 'input' }, slots: { edit: 'edit_name', default: 'default_name' } },
        { field: 'currUser', title: '下拉树单选', width: 200, editRender: {}, slots: { edit: 'currUser_edit', default: 'currUser_default' } },
        { field: 'currUserList', title: '下拉树多选', width: 200, editRender: {}, slots: { edit: 'currUserList_edit', default: 'currUserList_default' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', currUser: null, currUserList: [] },
        { id: 10002, name: '李四2', role: '测试工程师', currUser: 10002, currUserList: [10001] },
        { id: 10003, name: '王五3', role: '产品经理', currUser: null, currUserList: [10001, 10004] }
      ]
    }

    const currUserColumns: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: '姓名' },
      { field: 'role', title: '岗位' },
      { field: 'sex', title: '性别' },
      { field: 'address', title: '地址' }
    ]
    const currUserOptions: VxeTableSelectPropTypes.Options = [
      { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
      { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
    ]

    const currUserListColumns: VxeTableSelectPropTypes.Columns = [
      { field: 'label', title: '姓名' },
      { field: 'role', title: '岗位' },
      { field: 'sex', title: '性别' },
      { field: 'address', title: '地址' }
    ]
    const currUserListOptions: VxeTableSelectPropTypes.Options = [
      { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
      { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
    ]

    return {
      gridOptions,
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
