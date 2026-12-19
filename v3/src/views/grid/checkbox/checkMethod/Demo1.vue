<template>
  <div>
    <p>
      <vxe-button @click="toggleSelectRow(gridOptions.data[0])">设置第一行选中</vxe-button>
      <vxe-button @click="toggleSelectRow(gridOptions.data[1])">切换第二行选中</vxe-button>
      <vxe-button @click="setSelectRow([gridOptions.data[2], gridOptions.data[3]], true)">设置第三、四行选中</vxe-button>
      <vxe-button @click="selectAllEvent">设置所有行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">清除所有行选中</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      height: 500,
      rowConfig: {
        keyField: 'id',
        isHover: true
      },
      checkboxConfig: {
        labelField: 'name',
        checkMethod: ({ row }) => {
          return row.age > 26
        }
      },
      columns: [
        { type: 'checkbox', title: 'All' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '测试工程师', sex: '女', age: 38, address: '深圳市南山区' },
        { id: 10007, name: '王五7', role: '开发工程师', sex: '女', age: 29, address: '深圳市南山区' }
      ]
    }
    return {
      gridOptions
    }
  },
  methods: {
    toggleSelectRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.toggleCheckboxRow(row)
      }
    },
    setSelectRow  (rows: RowVO[], checked: boolean) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setCheckboxRow(rows, checked)
      }
    },
    selectAllEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setAllCheckboxRow(true)
      }
    },
    clearSelectEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.clearCheckboxRow()
      }
    }
  }
})
</script>
