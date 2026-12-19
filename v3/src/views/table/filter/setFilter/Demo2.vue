<template>
  <div>
    <vxe-button @click="changeFilters()">只修改 role 条件</vxe-button>
    <vxe-button @click="handleFilters">修改并触发 role 筛选</vxe-button>
    <vxe-button @click="handleClearEvent">清除筛选</vxe-button>
    <vxe-table
      border
      height="300"
      ref="tableRef"
      :loading="loading"
      :data="tableData"
      :filter-config="filterConfig"
      @filter-change="filterChangeEvent"
      @clear-all-filter="clearAllFilterEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="role" title="岗位" :filters="roleOptions"></vxe-column>
      <vxe-column field="sex" title="性别" :filters="sexOptions"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeTableDefines, VxeTablePropTypes } from 'vxe-table'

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

    const filterConfig: VxeTablePropTypes.FilterConfig<RowVO> = {
      remote: true
    }

    const roleOptions = [
      { label: '开发工程师', value: '开发工程师' },
      { label: '测试工程师', value: '测试工程师' },
      { label: '产品经理', value: '产品经理' },
      { label: '设计师', value: '设计师' }
    ]

    const sexOptions = [
      { label: '男', value: '男' },
      { label: '女', value: '女' }
    ]

    return {
      loading: false,
      tableData,
      filterConfig,
      roleOptions,
      sexOptions
    }
  },
  methods: {
    findList (filterList?: VxeTableDefines.FilterCheckedParams<RowVO>[]) {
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
          if (filterList && filterList.length) {
            const queryFilerMaps = {
              role: [] as string[],
              sex: [] as string[]
            }
            filterList.forEach(item => {
              if (queryFilerMaps[item.field]) {
                queryFilerMaps[item.field] = item.values
              }
            })
            const rest = mockList.filter(item => {
              const { role: roleValues, sex: sexValues } = queryFilerMaps
              return roleValues.includes(item.role) && (!sexValues.length || sexValues.includes(item.sex))
            })
            this.tableData = rest
            resolve(rest)
          } else {
            this.tableData = mockList
            resolve(mockList)
          }
        }, 300)
      })
    },
    filterChangeEvent ({ filterList }) {
      this.findList(filterList)
    },
    clearAllFilterEvent ({ filterList }) {
      this.findList(filterList)
    },
    changeFilters () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 修改条件
        $table.setFilter('role', [
          { label: '开发工程师', value: '开发工程师', checked: false },
          { label: '测试工程师', value: '测试工程师', checked: true },
          { label: '产品经理', value: '产品经理', checked: false },
          { label: '设计师', value: '设计师', checked: false }
        ])
      }
    },
    handleFilters ({ $event }) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 修改筛选选项，调用该方法会触自动触发 filter-change 事件
        $table.setFilterByEvent($event, 'role', [
          { label: '开发工程师', value: '开发工程师', checked: false },
          { label: '测试工程师', value: '测试工程师', checked: true },
          { label: '产品经理', value: '产品经理', checked: false },
          { label: '设计师', value: '设计师', checked: false }
        ])
      }
    },
    handleClearEvent ({ $event }) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 多列筛选模式，清除筛选，调用该方法会自动触发 clear-all-filter 事件
        $table.clearFilterByEvent($event)
      }
    }
  },
  created () {
    this.findList()
  }
})
</script>
