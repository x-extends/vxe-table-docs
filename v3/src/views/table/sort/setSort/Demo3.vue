<template>
  <div>
    <vxe-button @click="handleSort('role', 'desc')">只修改 role 倒序</vxe-button>
    <vxe-button @click="handleSort('role', 'asc')">只修改 role 升序</vxe-button>
    <vxe-button @click="handleUpdateSort($event, 'role', 'desc')">修改并触发 role 倒序</vxe-button>
    <vxe-button @click="handleUpdateSort($event, 'role', 'asc')">修改并触发 role 升序</vxe-button>
    <vxe-button @click="handleClearEvent">清除排序</vxe-button>
    <vxe-table
      border
      height="300"
      ref="tableRef"
      :loading="loading"
      :data="tableData"
      :sort-config="sortConfig"
      @sort-change="sortChangeEvent"
      @clear-all-sort="clearSortSortEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="role" title="岗位" sortable></vxe-column>
      <vxe-column field="sex" title="性别" sortable></vxe-column>
      <vxe-column field="age" title="年龄" sortable></vxe-column>
      <vxe-column field="address" title="地址" sortable></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance, VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'
import { VxeButtonDefines } from 'vxe-pc-ui'
import XEUtils from 'xe-utils'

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
    const tableData: RowVO[] = []

    const sortConfig: VxeTablePropTypes.SortConfig<RowVO> = {
      remote: true,
      multiple: true
    }

    return {
      loading: false,
      tableData,
      sortConfig
    }
  },
  methods: {
    findList (field?: VxeColumnPropTypes.Field, order?: VxeTablePropTypes.SortOrder) {
      this.loading = true
      // 模拟接口
      return new Promise<RowVO[]>(resolve => {
        setTimeout(() => {
          this.loading = false
          const mockList = [
            { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, num: '3.8', num2: '3.8', address: '上海市浦东新区' },
            { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, num: '511', num2: '511', address: '广州市天河区' },
            { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, num: '12.8', num2: '12.8', address: '深圳市南山区' },
            { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, num: '103', num2: '103', address: '上海市浦东新区' },
            { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, num: '56', num2: '56', address: '深圳市南山区' },
            { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, num: '49', num2: '49', address: '上海市浦东新区' },
            { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, num: '400.9', num2: '400.9', address: '上海市浦东新区' },
            { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' }
          ]
          if (field && order) {
            const rest = XEUtils.orderBy(mockList, { field, order })
            this.tableData = rest
            resolve(rest)
          } else {
            this.tableData = mockList
            resolve(mockList)
          }
        }, 300)
      })
    },
    sortChangeEvent ({ field, order }) {
      this.findList(field, order)
    },
    clearSortSortEvent () {
      this.findList('', null)
    },
    handleSort (field: string, order: 'asc' | 'desc') {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 设置排序状态，默认不会更新数据，调用该方法不会触发任何事件
        $table.setSort({ field, order })
      }
    },
    handleUpdateSort (params: VxeButtonDefines.ClickEventParams, field: string, order: 'asc' | 'desc') {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 设置排序状态，调用该方法会自动触发 sort-change 事件
        $table.setSortByEvent(params.$event, { field, order })
      }
    },
    handleClearEvent ({ $event }) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 单列排序模式，清除排序，调用该方法会自动触发 clear-sort 与 sort-change 事件
        $table.clearSortByEvent($event)
      }
    }
  },
  created () {
    this.findList()
  }
})
</script>
