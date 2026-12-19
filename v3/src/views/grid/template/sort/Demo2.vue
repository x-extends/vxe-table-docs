<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      columns: [],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 100, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 234, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '测试工程师', sex: '1', age: 8, num: 10, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  created () {
    this.gridOptions.columns = [
      { type: 'seq', width: 70 },
      {
        field: 'name',
        title: '姓名',
        width: 200,
        sortable: true,
        slots: {
          sort: ({ column }) => {
            return <vxe-button mode="text" title="点击排序" status={column.order ? 'primary' : ''} icon={column.order === 'desc' ? 'vxe-icon-sort-alpha-desc' : 'vxe-icon-sort-alpha-asc'} onClick={ () => this.sortEvent(column.field, column.order) }></vxe-button>
          }
        }
      },
      { field: 'sex', title: '性别' },
      {
        field: 'num',
        title: '数量',
        sortable: true,
        slots: {
          sort: ({ column }) => {
            return <vxe-button mode="text" title="点击排序" status={column.order ? 'primary' : ''} icon={column.order === 'desc' ? 'vxe-icon-sort-numeric-desc' : 'vxe-icon-sort-numeric-asc'} onClick={ () => this.sortEvent(column.field, column.order) }></vxe-button>
          }
        }
      },
      { field: 'age', title: '年龄' },
      { field: 'address', title: '地址' }
    ]
  },
  methods: {
    sortEvent (field: string, order: string | null) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        // 触发事件用 setSortByEvent
        $grid.setSort({
          field,
          order: order === 'desc' ? 'asc' : (order === 'asc' ? null : 'desc')
        }, true)
      }
    }
  }
})
</script>
