<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #name_default="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #nickname_default="{ row }">
        <vxe-input v-model="row.nickname"></vxe-input>
      </template>
      <template #role_default="{ row }">
        <vxe-input v-model="row.role"></vxe-input>
      </template>
      <template #age_default="{ row }">
        <vxe-number-input v-model="row.age"></vxe-number-input>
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
  nickname: string
  role: string
  age: number | null
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 400,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: 'Name', minWidth: 200, slots: { default: 'name_default' } },
        { field: 'nickname', title: 'Nickname', width: 300, slots: { default: 'nickname_default' } },
        { field: 'role', title: 'Role', width: 300, slots: { default: 'role_default' } },
        { field: 'age', title: 'Age', width: 140, slots: { default: 'age_default' } }
      ],
      data: [
        { id: 10001, name: 'Test1', nickname: 'Nickname1', role: 'Develop', age: null },
        { id: 10002, name: 'Test2', nickname: 'Nickname2', role: 'Test', age: 41 },
        { id: 10003, name: 'Test3', nickname: 'Nickname3', role: 'PM', age: 58 },
        { id: 10004, name: 'Test4', nickname: 'Nickname4', role: 'Develop', age: 37 },
        { id: 10005, name: 'Test5', nickname: 'Nickname5', role: 'Test', age: 20 },
        { id: 10006, name: 'Test6', nickname: 'Nickname6', role: 'Test', age: 39 },
        { id: 10007, name: 'Test7', nickname: 'Nickname7', role: 'Develop', age: 22 },
        { id: 10008, name: 'Test8', nickname: 'Nickname8', role: 'Develop', age: 29 },
        { id: 10009, name: 'Test9', nickname: 'Nickname9', role: 'Test', age: 22 },
        { id: 10010, name: 'Test10', nickname: 'Nickname10', role: 'PM', age: 33 },
        { id: 10011, name: 'Test11', nickname: 'Nickname11', role: 'Develop', age: 45 },
        { id: 10012, name: 'Test12', nickname: 'Nickname12', role: 'Test', age: 27 },
        { id: 10013, name: 'Test13', nickname: 'Nickname13', role: 'Develop', age: 31 },
        { id: 10014, name: 'Test14', nickname: 'Nickname14', role: 'PM', age: 50 },
        { id: 10015, name: 'Test15', nickname: 'Nickname15', role: 'Test', age: 24 },
        { id: 10016, name: 'Test16', nickname: 'Nickname16', role: 'Develop', age: 36 },
        { id: 10017, name: 'Test17', nickname: 'Nickname17', role: 'Test', age: 28 },
        { id: 10018, name: 'Test18', nickname: 'Nickname18', role: 'PM', age: 42 },
        { id: 10019, name: 'Test19', nickname: 'Nickname19', role: 'Develop', age: 25 },
        { id: 10020, name: 'Test20', nickname: 'Nickname20', role: 'Test', age: 34 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
