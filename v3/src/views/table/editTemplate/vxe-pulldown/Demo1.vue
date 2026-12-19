<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200" :edit-render="{autoFocus: 'input'}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="userName" title="下拉列表" width="200" :edit-render="{autoFocus: 'input'}">
        <template #edit="{ row }">
          <DemoUserSelectPulldown v-model="row.userName" />
        </template>
        <template #default="{ row }">
          <vxe-icon name="user"></vxe-icon>
          <span>{{ row.userName }}</span>
        </template>
      </vxe-column>
      <vxe-column field="role" title="下拉表格" width="200" :edit-render="{autoFocus: 'input'}">
        <template #edit="{ row }">
          <DemoRoleSelectPulldown v-model="row.role" />
        </template>
        <template #default="{ row }">
          <vxe-icon name="company"></vxe-icon>
          <span>{{ row.role }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
// import DemoUserSelectPulldown from './DemoUserSelectPulldown.vue'
// import DemoRoleSelectPulldown from './DemoRoleSelectPulldown.vue'

interface RowVO {
  id: number
  name: string
  role: string
  userName: string
}

export default Vue.extend({
  // components: {
  //   DemoUserSelectPulldown,
  //   DemoRoleSelectPulldown
  // },
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', userName: 'test6' },
      { id: 10002, name: '李四2', role: '测试工程师', userName: 'test1' },
      { id: 10003, name: '王五3', role: '产品经理', userName: 'test5' },
      { id: 10004, name: '赵六4', role: '测试工程师', userName: 'test5' },
      { id: 10005, name: '张三5', role: '开发工程师', userName: 'test2' },
      { id: 10006, name: '李四6', role: '开发工程师', userName: 'test1' },
      { id: 10007, name: '王五7', role: '产品经理', userName: 'test7' },
      { id: 10008, name: '赵六8', role: '开发工程师', userName: 'test5' }
    ]

    return {
      tableData
    }
  }
})
</script>
