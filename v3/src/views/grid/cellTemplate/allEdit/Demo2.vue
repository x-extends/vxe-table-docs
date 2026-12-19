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
      <template #sex_default="{ row }">
        <vxe-input v-model="row.sex"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  age: number | null
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      showOverflow: true,
      height: 500,
      loading: false,
      virtualYConfig: { enabled: true },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200, slots: { default: 'name_default' } },
        { field: 'nickname', title: '昵称', width: 300, slots: { default: 'nickname_default' } },
        { field: 'role', title: '岗位', width: 300, slots: { default: 'role_default' } },
        { field: 'age', title: '年龄', width: 140, slots: { default: 'age_default' } },
        { field: 'sex', title: '性别', width: 140, slots: { default: 'sex_default' } }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  mounted () {
    this.loadList()
  },
  methods: {
    loadList () {
      this.gridOptions.loading = true
      setTimeout(() => {
        const list: RowVO[] = []
        for (let i = 0; i < 1000; i++) {
          list.push(
            { id: 10000 + i, name: '测试工程师' + i, nickname: 'Nickname' + i, role: i % 3 ? '测试工程师' : '开发工程师', age: i % 2 ? 18 : null }
          )
        }
        this.gridOptions.data = list
        this.gridOptions.loading = false
      }, 200)
    }
  }
})
</script>
