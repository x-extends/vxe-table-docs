<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  date: string
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      height: 500,
      border: true,
      showOverflow: true,
      virtualXConfig: {
        enabled: false
      },
      spanMethod: ({ row, column }) => {
        const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
        if ($grid && $grid.isAggregateRecord(row)) {
          const { tableColumn } = $grid.getTableColumn()
          if (column.field === 'name') {
            return { rowspan: 1, colspan: tableColumn.length }
          }
          return { rowspan: 0, colspan: 0 }
        }
        return { rowspan: 1, colspan: 1 }
      },
      aggregateConfig: {
        groupFields: ['role'],
        showTotal: true,
        contentMethod ({ groupValue }) {
          return `分组---------------------------------------------占满一行-------------------------------------------${groupValue}`
        }
      },
      columns: [
        { field: 'name', title: '姓名', minWidth: 300, rowGroupNode: true },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, date: '2025-02-01', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, date: '2025-01-01', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, date: '2025-05-01', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 32, date: '2025-01-01', address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 30, date: '2025-01-01', address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '男', age: 30, date: '2025-03-01', address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '女', age: 29, date: '2025-05-01', address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 35, date: '2025-11-01', address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 21, date: '2025-05-01', address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '产品经理', sex: '女', age: 28, date: '2025-03-01', address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, date: '2025-03-01', address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 37, date: '2025-10-01', address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, date: '2025-02-01', address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, date: '2025-08-01', address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '设计师', sex: '男', age: 21, date: '2025-05-01', address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '设计师', sex: '女', age: 21, date: '2025-10-01', address: '上海市浦东新区' },
        { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, date: '2025-12-01', address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, date: '2025-10-01', address: '上海市浦东新区' },
        { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, date: '2025-02-01', address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, date: '2025-03-01', address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
