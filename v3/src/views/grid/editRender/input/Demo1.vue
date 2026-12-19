<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  date: string
  time: string
  month: string
  week: string
  color: string
  address: string
}

export default Vue.extend({
  data () {
    const nameEditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'input',
      events: {
        input (cellParams, event: InputEvent) {
          const { row, column } = cellParams
          const inputEl = event.currentTarget as HTMLInputElement
          console.log('input', row, column.field, 'value=', inputEl.value)
        }
      }
    }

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
        { field: 'name', title: '姓名', minWidth: 200, editRender: nameEditRender },
        { field: 'age', title: '数字', width: 200, editRender: { name: 'input', attrs: { type: 'number' } } },
        { field: 'date', title: '日期', width: 200, editRender: { name: 'input', attrs: { type: 'date' } } },
        { field: 'month', title: '月份', width: 200, editRender: { name: 'input', attrs: { type: 'month' } } },
        { field: 'week', title: '周', width: 200, editRender: { name: 'input', attrs: { type: 'week' } } },
        { field: 'time', title: '时间', width: 200, editRender: { name: 'input', attrs: { type: 'time' } } },
        { field: 'color', title: '颜色', width: 200, editRender: { name: 'input', attrs: { type: 'color' } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, date: '', time: '', month: '', week: '', color: '', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, date: '', time: '', month: '', week: '', color: '', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, date: '2024-06-06', time: '10:30', month: '2024-06', week: '', color: '#571414', address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
