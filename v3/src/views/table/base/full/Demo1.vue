<template>
  <div>
    <vxe-table
      border
      stripe
      height="400"
      :loading="loading"
      :column-config="{resizable: true}"
      :row-config="{isHover: true}"
      :checkbox-config="{labelField: 'id', highlight: true, range: true}"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column type="checkbox" title="ID" width="140"></vxe-column>
      <vxe-column field="name" title="姓名" sortable></vxe-column>
      <vxe-column field="sex" title="性别" :filters="sexOptions" :filter-multiple="false" :formatter="formatterSex"></vxe-column>
      <vxe-column field="age" title="年龄" :filters="ageOptions" :filter-method="filterAgeMethod" sortable></vxe-column>
      <vxe-column field="address" title="地址" show-overflow></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = []

    const sexOptions = [
      { label: '女', value: '0' },
      { label: '男', value: '1' }
    ]

    const ageOptions = [
      { label: '大于16岁', value: 16 },
      { label: '大于26岁', value: 26 },
      { label: '大于30岁', value: 30 }
    ]

    const formatterSex: VxeColumnPropTypes.Formatter<RowVO> = ({ cellValue }) => {
      const item = sexOptions.find(item => item.value === cellValue)
      return item ? item.label : ''
    }

    const filterAgeMethod: VxeColumnPropTypes.FilterMethod<RowVO> = ({ value, row }) => {
      return row.age >= value
    }

    return {
      loading: false,
      tableData,
      sexOptions,
      ageOptions,
      formatterSex,
      filterAgeMethod
    }
  },
  mounted () {
    this.loading = true
    setTimeout(() => {
      this.tableData = [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, address: '深圳市南山区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '1', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '1', age: 30, address: '深圳市南山区' },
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
      this.loading = false
    }, 500)
  }
})
</script>
