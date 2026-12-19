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
}

export default Vue.extend({
  data () {
    const dateFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeDatePicker'
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      columns: [
        { field: 'id', title: 'ID' },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'date', title: '日期', filters: [{ data: '' }], filterRender: dateFilterRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, date: '2024-10-01' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, date: '2024-08-12' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, date: '2024-10-07' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, date: '2024-11-05' }
      ]
    }

    return {
      gridOptions,
      dateFilterRender
    }
  }
})
</script>
