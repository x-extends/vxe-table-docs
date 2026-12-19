<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #edit_name="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>

      <template #edit_start_and_end="{ row }">
        <vxe-date-range-picker :start-value.sync="row.startDate" :end-value.sync="row.endDate"></vxe-date-range-picker>
      </template>
      <template #default_start_and_end="{ row }">
        <span>{{ row.startDate }} ~ {{ row.endDate }}</span>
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
  startDate: string
  endDate: string
  address: string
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
        { field: 'name', title: '姓名', minWidth: 180, editRender: {}, slots: { edit: 'edit_name' } },
        { field: 'startAndEnd', title: '日期范围', width: 320, editRender: {}, slots: { default: 'default_start_and_end', edit: 'edit_start_and_end' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', startDate: '', endDate: '', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', startDate: '2025-09-01', endDate: '2025-10-10', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', startDate: '2024-06-06', endDate: '2024-08-06', address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
