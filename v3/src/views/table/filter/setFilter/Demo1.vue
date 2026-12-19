<template>
  <div>
    <vxe-button @click="changeFilters()">只修改 role 条件</vxe-button>
    <vxe-button @click="handleFilters">修改并触发 role 筛选</vxe-button>
    <vxe-button @click="clearFilterEvent">清除筛选</vxe-button>
    <vxe-table
      border
      height="300"
      ref="tableRef"
      :data="tableData"
      :filter-config="filterConfig">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="role" title="岗位" :filters="roleOptions"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, num: '3.8', num2: '3.8', address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, num: '511', num2: '511', address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, num: '12.8', num2: '12.8', address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, num: '103', num2: '103', address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, num: '56', num2: '56', address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, num: '49', num2: '49', address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, num: '400.9', num2: '400.9', address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' }
    ]

    const filterConfig: VxeTablePropTypes.FilterConfig<RowVO> = {
    }

    const roleOptions = [
      { label: '开发工程师', value: '开发工程师' },
      { label: '测试工程师', value: '测试工程师' },
      { label: '产品经理', value: '产品经理' },
      { label: '设计师', value: '设计师' }
    ]

    return {
      tableData,
      filterConfig,
      roleOptions
    }
  },
  methods: {
    changeFilters () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 修改筛选选项，调用该方法不会触发任何事件
        $table.setFilter('role', [
          { label: '开发工程师', value: '开发工程师', checked: false },
          { label: '测试工程师', value: '测试工程师', checked: true },
          { label: '产品经理', value: '产品经理', checked: false },
          { label: '设计师', value: '设计师', checked: false }
        ])
      }
    },
    handleFilters () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 修改筛选选项，如果传 true，则自动更新本地筛选，调用该方法不会触发任何事件；如果需要自动触发事件，需要调用 setFilterByEvent 方法
        $table.setFilter('role', [
          { label: '开发工程师', value: '开发工程师', checked: false },
          { label: '测试工程师', value: '测试工程师', checked: true },
          { label: '产品经理', value: '产品经理', checked: false },
          { label: '设计师', value: '设计师', checked: false }
        ], true)
      }
    },
    clearFilterEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        // 清除筛选状态，调用该方法不会触发任何事件，如果是本地筛选，会自动更新数据；如果需要自动触发事件，需要调用 clearFilterByEvent 方法
        $table.clearFilter()
      }
    }
  }
})
</script>
