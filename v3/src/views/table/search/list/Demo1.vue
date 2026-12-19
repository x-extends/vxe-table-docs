<template>
  <div>
    <p>
      <vxe-input v-model="filterName" type="search" placeholder="试试全表搜索" clearable @change="searchEvent"></vxe-input>
    </p>

    <vxe-table
      border
      class="mylist-table"
      height="400"
      :column-config="{useKey: true}"
      :row-config="{useKey: true}"
      :data="list">
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column field="name" title="姓名" type="html"></vxe-column>
      <vxe-column field="role" title="岗位" type="html"></vxe-column>
      <vxe-column field="age" title="年龄" type="html"></vxe-column>
      <vxe-column field="address" title="地址" type="html"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  amount: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, amount: 888, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, amount: 666, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '1', age: 32, amount: 89, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '0', age: 23, amount: 1000, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '0', age: 30, amount: 999, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '0', age: 21, amount: 998, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '1', age: 29, amount: 2000, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '1', age: 35, amount: 999, address: '上海市浦东新区' },
      { id: 10009, name: '张三9', role: '测试工程师', sex: '1', age: 26, amount: 2000, address: '上海市浦东新区' },
      { id: 100010, name: '李四10', role: '开发工程师', sex: '1', age: 21, amount: 666, address: '上海市浦东新区' }
    ]

    const list: RowVO[] = []

    return {
      tableData,
      filterName: '',
      list
    }
  },
  methods: {
    handleSearch () {
      const filterVal = String(this.filterName).trim().toLowerCase()
      if (filterVal) {
        const filterRE = new RegExp(filterVal, 'gi')
        const searchProps = ['name', 'role', 'age', 'address']
        const rest = this.tableData.filter(item => searchProps.some(key => String(item[key]).toLowerCase().indexOf(filterVal) > -1))
        this.list = rest.map(row => {
          // 搜索为克隆数据，不会污染源数据
          const item = XEUtils.clone(row)
          searchProps.forEach(key => {
            item[key] = String(item[key]).replace(filterRE, match => `<span class="keyword-highlight">${match}</span>`)
          })
          return item
        })
      } else {
        this.list = this.tableData
      }
    },
    // 节流函数,间隔500毫秒触发搜索
    searchEvent: XEUtils.throttle(function () {
      this.handleSearch()
    }, 500, { trailing: true, leading: true })
  },
  created () {
    this.handleSearch()
  }
})
</script>

<style lang="scss" scoped>
.mylist-table {
  ::v-deep(.keyword-highlight)  {
    background-color: #FFFF00;
  }
}
</style>
