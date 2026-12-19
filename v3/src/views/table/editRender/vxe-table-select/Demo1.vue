<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200" :edit-render="{ name: 'VxeInput' }"></vxe-column>
      <vxe-column field="currUser" title="下拉表格单选" width="200" :edit-render="currUserEditRender"></vxe-column>
      <vxe-column field="currUserList" title="下拉表格多选" width="200" :edit-render="currUserListEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableSelectProps } from 'vxe-pc-ui'
import type { VxeColumnPropTypes } from 'vxe-table'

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

    const currUserEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeTableSelectProps> = {
      name: 'VxeTableSelect',
      props: {
        columns: [
          { field: 'label', title: 'Name' },
          { field: 'role', title: 'Role' },
          { field: 'sex', title: 'Sex' },
          { field: 'address', title: 'Address' }
        ]
      },
      options: [
        { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
        { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
      ]
    }

    const currUserListEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeTableSelectProps> = {
      name: 'VxeTableSelect',
      props: {
        multiple: true,
        columns: [
          { field: 'label', title: 'Name' },
          { field: 'role', title: 'Role' },
          { field: 'sex', title: 'Sex' },
          { field: 'address', title: 'Address' }
        ]
      },
      options: [
        { value: 10001, label: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { value: 10002, label: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { value: 10003, label: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
        { value: 10004, label: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
      ]
    }

    return {
      tableData,
      currUserEditRender,
      currUserListEditRender
    }
  }
})
</script>
