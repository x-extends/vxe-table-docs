<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: string
  name: string
  role: string
  sex: string
  num: string
  address: string
}

function sumMethod (list: RowVO[] = [], field: string) {
  let num = 0
  list.forEach(row => {
    num += Number(row[field])
  })
  return num
}

function meanMethod (list: RowVO[], field: string) {
  let num = 0
  list.forEach(row => {
    num += Number(row[field])
  })
  return (num / list.length).toFixed(2)
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {}

    return {
      gridOptions
    }
  },
  created () {
    this.gridOptions = {
      border: true,
      showFooter: true,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: '10001', name: '张三1', role: '开发工程师', sex: '男', num: '28', address: '上海市浦东新区' },
        { id: '10002', name: '李四2', role: '测试工程师', sex: '女', num: '22', address: '广州市天河区' },
        { id: '10003', name: '王五3', role: '产品经理', sex: '男', num: '32', address: '上海市浦东新区' },
        { id: '10004', name: '赵六4', role: '设计师', sex: '女', num: '24', address: '上海市浦东新区' },
        { id: '10005', name: '张三5', role: '开发工程师', sex: '男', num: '42', address: '广州市天河区' },
        { id: '10006', name: '李四6', role: '测试工程师', sex: '女', num: '39', address: '上海市浦东新区' },
        { id: '10007', name: '王五7', role: '开发工程师', sex: '男', num: '46', address: '上海市浦东新区' },
        { id: '10008', name: '赵六8', role: '产品经理', sex: '女', num: '49', address: '广州市天河区' }
      ],
      footerMethod: () => {
        const { columns = [], data = [] } = this.gridOptions
        return [
          columns.map((column, index) => {
            if (index === 0) {
              return '合计'
            }
            if (column.field === 'num') {
              return `￥${sumMethod(data, column.field)}`
            }
            return '-'
          }),
          columns.map((column, index) => {
            if (index === 0) {
              return '平均'
            }
            if (column.field === 'num') {
              return `${meanMethod(data, column.field)}元`
            }
            return '-'
          })
        ]
      }
    }
  }
})
</script>
