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
  address: string
}

const sumMethod = (list: RowVO[], field: string) => {
  let num = 0
  list.forEach(row => {
    num += Number(row[field])
  })
  return num
}

const meanMethod = (list: RowVO[], field: string) => {
  let num = 0
  list.forEach(row => {
    num += Number(row[field])
  })
  return (num / list.length).toFixed(2)
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      showFooter: true,
      columns: [
        { field: 'id', title: 'ID' },
        {
          field: 'name',
          title: '姓名',
          filters: [
            { label: '张三1', value: '张三1' },
            { label: '李四2', value: '李四2' },
            { label: '王五3', value: '王五3' },
            { label: '赵六4', value: '赵六4' },
            { label: '张三5', value: '张三5' }
          ]
        },
        {
          field: 'sex',
          title: '性别',
          filterMultiple: false,
          filters: [
            { label: '男', value: '男' },
            { label: '女', value: '女' }
          ]
        },
        {
          field: 'age',
          title: '年龄',
          filters: [
            { label: '28', value: 28 },
            { label: '22', value: 22 },
            { label: '38', value: 38 }
          ]
        },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 54, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 44, address: '广州市天河区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 52, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 34, address: '广州市天河区' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 24, address: '上海市浦东新区' },
        { id: 100010, name: '李四10', role: '开发工程师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  created () {
    this.gridOptions.footerMethod = ({ columns }) => {
      const $grid = this.$refs.gridRef as VxeGridInstance
      if (!$grid) {
        return [
          ['合计'],
          ['平均']
        ]
      }
      const { visibleData } = $grid.getTableData()
      return [
        columns.map((column, index) => {
          if (index === 0) {
            return '合计'
          }
          if (column.field === 'age') {
            return sumMethod(visibleData as RowVO[], column.field)
          }
          return '-'
        }),
        columns.map((column, index) => {
          if (index === 0) {
            return '平均'
          }
          if (column.field === 'age') {
            return meanMethod(visibleData as RowVO[], column.field)
          }
          return '-'
        })
      ]
    }
  }
})
</script>
