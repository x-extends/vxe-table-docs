<template>
  <div>
    <vxe-switch v-model="filterConfig.showIcon"></vxe-switch>
    <vxe-button @click="openFilters('name')">弹出 name</vxe-button>
    <vxe-button @click="openFilters('role')">弹出 role</vxe-button>
    <vxe-button @click="closeFilters()">关闭筛选</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeTablePropTypes } from 'vxe-table'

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
    const filterConfig: VxeTablePropTypes.FilterConfig<RowVO> = {
      showIcon: true
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      filterConfig,
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'name',
          title: '姓名',
          minWidth: 400,
          filters: [
            { label: '开发工程师', value: '李四2' },
            { label: '王五3', value: '王五3' }
          ]
        },
        {
          field: 'role',
          title: '岗位',
          minWidth: 200,
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        { field: 'sex', title: '性别', width: 200 },
        { field: 'age', title: '年龄', width: 300 },
        { field: 'attr1', title: 'Attr1', width: 400 },
        { field: 'attr2', title: 'Attr2', width: 400 },
        { field: 'address', title: '地址', width: 400 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, num: '3.8', num2: '3.8', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, num: '511', num2: '511', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, num: '12.8', num2: '12.8', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, num: '103', num2: '103', address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, num: '56', num2: '56', address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, num: '49', num2: '49', address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, num: '400.9', num2: '400.9', address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, num: '5000', num2: '5000', address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      filterConfig
    }
  },
  methods: {
    openFilters (field: string) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        // 打开筛选
        $grid.openFilter(field)
      }
    },
    closeFilters () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        // 关闭筛选
        $grid.closeFilter()
      }
    }
  }
})
</script>
