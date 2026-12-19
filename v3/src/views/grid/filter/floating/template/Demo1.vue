<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #nameFilter="{ option }">
        <vxe-input v-model="option.data" clearable @change="updateNameFilterStatus(option)"></vxe-input>
      </template>

      <template #nameFloatingFilter="{ option, column }">
        <vxe-input v-model="option.data" clearable @change="changeNameFilter(option, column)"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps, VxeGridInstance } from 'vxe-table'
import XEUtils from 'xe-utils'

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
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      filterConfig: {
        showIcon: true
      },
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        {
          field: 'name',
          title: '姓名',
          filters: [
            { data: '' }
          ],
          filterMethod ({ option, row, column }) {
            if (option.data) {
              return `${row[column.field]}`.indexOf(option.data) > -1
            }
            return true
          },
          slots: {
            filter: 'nameFilter',
            floatingFilter: 'nameFloatingFilter'
          }
        },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, date: '2025-10-01' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, date: '2025-10-02' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, date: '2025-10-05' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 54, date: '2025-10-14' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 44, date: '2025-09-01' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, date: '2025-08-15' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 52, date: '2025-11-12' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 34, date: '2025-11-27' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 24, date: '2025-10-18' },
        { id: 100010, name: '李四10', role: '开发工程师', sex: '女', age: 24, date: '2025-10-25' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    updateNameFilterStatus (option) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.updateFilterOptionStatus(option, !!option.data)
      }
    },
    changeNameFilter: XEUtils.debounce(function (option, column) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.updateFilterOptionStatus(option, !!option.data)
        $grid.saveFilter(column) // $table.saveFilterByEvent(new Event('keydown'), column)
      }
    }, 500, { leading: false, trailing: true })
  }
})
</script>
