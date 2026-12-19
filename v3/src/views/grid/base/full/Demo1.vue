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
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const sexOptions = [
      { label: '女', value: '0' },
      { label: '男', value: '1' }
    ]

    const ageOptions = [
      { label: '大于16岁', value: 16 },
      { label: '大于26岁', value: 26 },
      { label: '大于30岁', value: 30 }
    ]

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      stripe: true,
      loading: false,
      height: 400,
      columnConfig: {
        resizable: true
      },
      rowConfig: {
        isHover: true
      },
      checkboxConfig: {
        labelField: 'id',
        highlight: true,
        range: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { type: 'checkbox', title: 'ID', width: 140 },
        { field: 'name', title: '姓名', sortable: true },
        {
          field: 'sex',
          title: '性别',
          filters: sexOptions,
          filterMultiple: false,
          formatter ({ cellValue }) {
            const item = sexOptions.find(item => item.value === cellValue)
            return item ? item.label : ''
          }
        },
        {
          field: 'age',
          title: '年龄',
          filters: ageOptions,
          filterMethod ({ value, row }) {
            return row.age >= value
          },
          sortable: true
        },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  created () {
    this.gridOptions.loading = true
    setTimeout(() => {
      this.gridOptions.data = [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '1', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '1', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '0', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '0', age: 35, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '1', age: 21, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '测试工程师', sex: '0', age: 29, address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '开发工程师', sex: '1', age: 27, address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '测试工程师', sex: '0', age: 24, address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '1', age: 34, address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '测试工程师', sex: '1', age: 21, address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '开发工程师', sex: '0', age: 20, address: '上海市浦东新区' },
        { id: 10017, name: '张三17', role: '测试工程师', sex: '1', age: 31, address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '开发工程师', sex: '0', age: 32, address: '上海市浦东新区' },
        { id: 10019, name: '王五19', role: '测试工程师', sex: '1', age: 37, address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '1', age: 41, address: '上海市浦东新区' }
      ]
      this.gridOptions.loading = false
    }, 500)
  }
})
</script>
