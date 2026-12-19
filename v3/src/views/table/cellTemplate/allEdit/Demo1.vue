<template>
  <div>
    <vxe-table
      border
      show-overflow
      height="500"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200">
        <template #default="{ row }">
          <vxe-input v-model="row.name"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="nickname" title="昵称" width="300">
        <template #default="{ row }">
          <vxe-input v-model="row.nickname"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="role" title="岗位" width="300">
        <template #default="{ row }">
          <vxe-input v-model="row.role"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="age" title="年龄" width="140">
        <template #default="{ row }">
          <vxe-number-input v-model="row.age"></vxe-number-input>
        </template>
      </vxe-column>
      <vxe-column field="sex" title="性别" width="140">
        <template #default="{ row }">
          <vxe-input v-model="row.sex"></vxe-input>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  age: number | null
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', nickname: '', role: '开发工程师', age: null },
      { id: 10002, name: '李四2', nickname: '', role: '测试工程师', age: 41 },
      { id: 10003, name: '王五3', nickname: '', role: '产品经理', age: 58 },
      { id: 10004, name: '赵六4', nickname: '', role: '开发工程师', age: 37 },
      { id: 10005, name: '张三5', nickname: '', role: '测试工程师', age: 20 },
      { id: 10006, name: '李四6', nickname: '', role: '测试工程师', age: 39 },
      { id: 10007, name: '王五7', nickname: '', role: '开发工程师', age: 22 },
      { id: 10008, name: '赵六8', nickname: '', role: '开发工程师', age: 29 },
      { id: 10009, name: '张三9', nickname: '', role: '测试工程师', age: 22 }
    ]

    return {
      tableData
    }
  }
})
</script>
