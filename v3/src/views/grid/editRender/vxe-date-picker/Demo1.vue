<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  date: string
  time: string
  year: string
  quarter: string
  month: string
  week: string
  datetime: string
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
        { field: 'name', title: '姓名', minWidth: 180, editRender: { name: 'VxeInput' } },
        { field: 'date', title: '日期', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'date' } } },
        { field: 'datetime', title: '日期带时间', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'datetime' } } },
        { field: 'time', title: '时间', width: 180, editRender: { name: 'VxeDatePicker', props: { type: 'time' } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', date: '', time: '', year: '', quarter: '', month: '', week: '', datetime: '', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', date: '', time: '', year: '', quarter: '', month: '', week: '', datetime: '', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', date: '2024-06-06', time: '10:30', year: '2024', quarter: '2024-01-01', month: '2024-06', week: '2024-06-03', datetime: '2024-06-06 10:30:45', address: '上海市浦东新区' }
      ]
    }
    return {
      gridOptions
    }
  }
})
</script>
