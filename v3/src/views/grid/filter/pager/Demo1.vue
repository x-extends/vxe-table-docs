<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @page-change="pageChangeEvent"
      @filter-change="filterChangeEvent"
      @clear-all-filter="clearAllFilterEvent">
    </vxe-grid>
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
  num: string
  num2: string
  address: string
}

export default Vue.extend({
  data () {
    const queryFilterConfs: {
      field: string
      vals: string[]
    }[] = []

    const pageVO = {
      currentPage: 1,
      pageSize: 10,
      total: 0
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      loading: false,
      height: 400,
      columnConfig: {
        resizable: true
      },
      filterConfig: {
        remote: true
      },
      pagerConfig: pageVO,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300 },
        {
          field: 'role',
          title: '岗位',
          width: 240,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        {
          field: 'sex',
          title: '性别',
          width: 200,
          filters: [
            { label: '男', value: '男' },
            { label: '女', value: '女' }
          ]
        },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'address', title: '地址', width: 300 }
      ],
      data: []
    }

    return {
      gridOptions,
      pageVO,
      queryFilterConfs
    }
  },
  methods: {
    // 模拟后端接口
    loadList () {
      const mockList = [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, num: '3.8', num2: '3.8', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, num: '511', num2: '511', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, num: '12.8', num2: '12.8', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, num: '103', num2: '103', address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, num: '56', num2: '56', address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, num: '49', num2: '49', address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, num: '400.9', num2: '400.9', address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 48, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '女', age: 29, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '测试工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '开发工程师', sex: '男', age: 23, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '女', age: 21, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '开发工程师', sex: '女', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '测试工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10017, name: '张三17', role: '开发工程师', sex: '男', age: 28, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '产品经理', sex: '女', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10019, name: '王五19', role: '设计师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10021, name: '张三21', role: '设计师', sex: '男', age: 51, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10022, name: '李四22', role: '产品经理', sex: '女', age: 64, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10023, name: '王五23', role: '产品经理', sex: '男', age: 67, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10024, name: '赵六24', role: '开发工程师', sex: '女', age: 45, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10023, name: '张三25', role: '产品经理', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10025, name: '王五23', role: '开发工程师', sex: '男', age: 59, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10026, name: '李四26', role: '设计师', sex: '女', age: 53, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10027, name: '王五27', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10028, name: '赵六28', role: '设计师', sex: '男', age: 30, num: '5000', num2: '5000', address: '上海市浦东新区' },
        { id: 10029, name: '张三29', role: '测试工程师', sex: '男', age: 25, num: '5000', num2: '5000', address: '上海市浦东新区' }
      ]

      this.gridOptions.loading = true
      const searchConfs = this.queryFilterConfs
      setTimeout(() => {
        const { pageSize, currentPage } = this.pageVO
        const result = searchConfs.length
          ? mockList.filter(item => {
            return searchConfs.every(fItem => {
              const cellValue = item[fItem.field]
              return fItem.vals.some(val => `${cellValue}`.indexOf(val) > -1)
            })
          })
          : mockList
        this.pageVO.total = result.length
        this.gridOptions.data = result.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        this.gridOptions.loading = false
      }, 300)
    },
    pageChangeEvent ({ currentPage, pageSize }) {
      this.pageVO.currentPage = currentPage
      this.pageVO.pageSize = pageSize
      this.loadList()
    },
    filterChangeEvent ({ filterList }) {
      const searchConfs = filterList.map(item => {
        return {
          field: item.field,
          vals: item.values
        }
      })
      this.queryFilterConfs = searchConfs
      this.pageVO.currentPage = 1
      this.loadList()
    },
    clearAllFilterEvent () {
      this.queryFilterConfs = []
      this.pageVO.currentPage = 1
      this.loadList()
    }
  },
  created () {
    this.loadList()
  }
})
</script>
