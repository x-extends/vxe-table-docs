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
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'date1', title: '日期单选', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } },
        { field: 'date2', title: '日期多选', filterRender: { name: 'VxeDatePicker', props: { multiple: true, clearable: true } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, date1: '2025-10-01', date2: '2027-01-01' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, date1: '2025-10-02', date2: '2026-11-01' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, date1: '2025-10-05', date2: '2026-12-15' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 54, date1: '2025-10-14', date2: '2026-11-22' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 44, date1: '2025-09-01', date2: '2027-02-01' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, date1: '2025-08-15', date2: '2027-01-15' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 52, date1: '2025-11-12', date2: '2026-10-11' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 34, date1: '2025-11-27', date2: '2027-05-02' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 24, date1: '2025-10-18', date2: '2027-02-18' },
        { id: 100010, name: '李四10', role: '开发工程师', sex: '女', age: 24, date1: '2025-10-25', date2: '2026-12-26' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
