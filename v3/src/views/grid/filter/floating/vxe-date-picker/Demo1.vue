<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  date1: string
  date2: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'name', title: 'Name' },
        { field: 'role', title: 'Role' },
        { field: 'date1', title: '日期单选', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } },
        { field: 'date2', title: '日期多选', filterRender: { name: 'VxeDatePicker', props: { multiple: true, clearable: true } } }
      ],
      data: [
        { id: 10001, name: 'Test1', role: 'Develop', sex: 'Women', age: 28, date1: '2025-10-01', date2: '2027-01-01' },
        { id: 10002, name: 'Test2', role: 'Test', sex: 'Man', age: 22, date1: '2025-10-02', date2: '2026-11-01' },
        { id: 10003, name: 'Test3', role: 'PM', sex: 'Women', age: 32, date1: '2025-10-05', date2: '2026-12-15' },
        { id: 10004, name: 'Test4', role: 'Designer', sex: 'Man', age: 54, date1: '2025-10-14', date2: '2026-11-22' },
        { id: 10005, name: 'Test5', role: 'Develop', sex: 'Man', age: 44, date1: '2025-09-01', date2: '2027-02-01' },
        { id: 10006, name: 'Test6', role: 'Develop', sex: 'Women', age: 24, date1: '2025-08-15', date2: '2027-01-15' },
        { id: 10007, name: 'Test7', role: 'Test', sex: 'Man', age: 52, date1: '2025-11-12', date2: '2026-10-11' },
        { id: 10008, name: 'Test8', role: 'PM', sex: 'Women', age: 34, date1: '2025-11-27', date2: '2027-05-02' },
        { id: 10009, name: 'Test9', role: 'PM', sex: 'Man', age: 24, date1: '2025-10-18', date2: '2027-02-18' },
        { id: 100010, name: 'Test10', role: 'Develop', sex: 'Women', age: 24, date1: '2025-10-25', date2: '2026-12-26' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
