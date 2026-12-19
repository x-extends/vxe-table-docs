<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #default_name="{ row }">
        <span>{{ row.name }}</span>
      </template>

      <template #edit_role="{ row }">
        <vxe-select v-model="row.role" :options="roleOptions" filterable></vxe-select>
      </template>
      <template #default_role="{ row }">
        <span>{{ formatRoleLabel(row.role) }}</span>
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
  sexList: string[]
  type: string
  typeList: string[]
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
        { field: 'role', title: '大数据量选项', width: 200, editRender: {}, slots: { edit: 'edit_role', default: 'default_role' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '', sexList: [], type: '', typeList: [] },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', sexList: ['男', '女'], type: '2-1', typeList: ['1-2', '2-1'] },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', sexList: [], type: '', typeList: [] }
      ]
    }

    const roleOptions: any[] = []

    return {
      gridOptions,
      roleOptions
    }
  },
  methods: {
    formatRoleLabel (role: string) {
      const item = this.roleOptions.find(item => item.value === role)
      return item ? item.label : role
    }
  },
  created () {
    // 模拟后端接口
    setTimeout(() => {
      const list: any[] = []
      for (let i = 0; i < 10000; i++) {
        list.push({
          value: `role${i}`,
          label: `角色${i}`
        })
      }
      this.roleOptions = list
    }, 100)
  }
})
</script>
