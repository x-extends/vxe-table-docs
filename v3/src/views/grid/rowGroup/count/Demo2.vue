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
  sex: string
  num: number
  age: number
  date: string
  address: string
}

export default Vue.extend({
  data () {
    const sumRow = {
      seq: '合计',
      num: 0,
      age: 0
    }

    const gridOptions: VxeGridProps<RowVO> = {
      height: 500,
      loading: false,
      showOverflow: true,
      showFooter: true,
      aggregateConfig: {
        groupFields: ['role'],
        calcValuesMethod ({ column, children }) {
          if (column.field === 'num') {
            let numSum = 0
            children.forEach(item => {
              numSum += item.num
            })
            return numSum
          }
          if (column.field === 'age') {
            let ageCount = 0
            children.forEach(item => {
              ageCount += item.age
            })
            return Math.floor(ageCount / children.length)
          }
          return 0
        },
        formatValuesMethod ({ aggValue, column }) {
          if (column.field === 'num') {
            return `合计：${aggValue}`
          }
          if (column.field === 'age') {
            return `平均：${aggValue}`
          }
          return aggValue
        }
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, rowGroupNode: true },
        { field: 'role', title: '岗位' },
        { field: 'num', title: '数量', aggFunc: true },
        { field: 'age', title: '年龄', aggFunc: true },
        { field: 'address', title: '地址' }
      ],
      data: [],
      footerData: [
        sumRow
      ]
    }

    return {
      gridOptions,
      sumRow
    }
  },
  created () {
    this.loadList()
  },
  methods: {
    // 模拟后端接口
    loadList () {
      this.gridOptions.loading = true
      setTimeout(() => {
        const list: RowVO[] = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, num: 63, date: '2025-02-01', address: '上海市浦东新区' },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, num: 63, date: '2025-01-01', address: '广州市天河区' },
          { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, num: 10, date: '2025-05-01', address: '上海市浦东新区' },
          { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 32, num: 24, date: '2025-01-01', address: '上海市浦东新区' },
          { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 30, num: 98, date: '2025-01-01', address: '上海市浦东新区' },
          { id: 10006, name: '李四6', role: '设计师', sex: '男', age: 30, num: 46, date: '2025-03-01', address: '上海市浦东新区' },
          { id: 10007, name: '王五7', role: '测试工程师', sex: '女', age: 29, num: 35, date: '2025-05-01', address: '上海市浦东新区' },
          { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 35, num: 84, date: '2025-11-01', address: '上海市浦东新区' },
          { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 21, num: 25, date: '2025-05-01', address: '上海市浦东新区' },
          { id: 10010, name: '李四10', role: '产品经理', sex: '女', age: 28, num: 32, date: '2025-03-01', address: '上海市浦东新区' },
          { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, num: 24, date: '2025-03-01', address: '上海市浦东新区' },
          { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 37, num: 28, date: '2025-10-01', address: '上海市浦东新区' },
          { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, num: 38, date: '2025-02-01', address: '上海市浦东新区' },
          { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, num: 46, date: '2025-08-01', address: '上海市浦东新区' },
          { id: 10015, name: '王五15', role: '设计师', sex: '男', age: 21, num: 48, date: '2025-05-01', address: '上海市浦东新区' },
          { id: 10016, name: '赵六16', role: '设计师', sex: '女', age: 21, num: 59, date: '2025-10-01', address: '上海市浦东新区' },
          { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, num: 81, date: '2025-12-01', address: '上海市浦东新区' },
          { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, num: 75, date: '2025-10-01', address: '上海市浦东新区' },
          { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, num: 80, date: '2025-02-01', address: '上海市浦东新区' },
          { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, num: 60, date: '2025-03-01', address: '上海市浦东新区' }
        ]
        let countNum = 0
        let countAge = 0
        list.forEach(row => {
          countNum += Number(row.num)
          countAge += Number(row.age)
        })
        this.sumRow.num = Math.floor(countNum)
        this.sumRow.age = Math.floor(countAge)
        this.gridOptions.data = list
        this.gridOptions.loading = false
      }, 200)
    }
  }
})
</script>
