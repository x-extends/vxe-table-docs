<template>
  <div>
    <vxe-table
      border
      ref="tableRef"
      height="500"
      :column-config="columnConfig"
      :row-config="rowConfig"
      :data="tableData"
      :checkbox-config="checkboxConfig"
      @checkbox-range-start="checkboxRangeStartEvent"
      @checkbox-range-end="checkboxRangeEndEvent">
      <vxe-column type="checkbox" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址" show-overflow></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '产品经理', sex: '女', age: 38, address: '深圳市南山区' },
      { id: 10008, name: '赵六8', role: '设计师', sex: '男', age: 24, address: '上海市浦东新区' },
      { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 35, address: '深圳市南山区' },
      { id: 10010, name: '李四10', role: '开发工程师', sex: '女', age: 31, address: '深圳市南山区' },
      { id: 10011, name: '王五11', role: '产品经理', sex: '女', age: 45, address: '深圳市南山区' },
      { id: 10012, name: '赵六12', role: '测试工程师', sex: '男', age: 39, address: '广州市天河区' },
      { id: 10013, name: '张三13', role: '开发工程师', sex: '女', age: 38, address: '深圳市南山区' }
    ]

    const columnConfig: VxeTablePropTypes.ColumnConfig<RowVO> = {
      resizable: true
    }

    const rowConfig: VxeTablePropTypes.RowConfig<RowVO> = {
      isCurrent: true,
      isHover: true
    }

    const checkboxConfig: VxeTablePropTypes.CheckboxConfig<RowVO> = {
      labelField: 'name',
      highlight: true,
      range: true
    }

    return {
      tableData,
      columnConfig,
      rowConfig,
      checkboxConfig
    }
  },
  methods: {
    checkboxRangeStartEvent () {
      console.log('开始拖拽选择')
    },
    checkboxRangeEndEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const selectRecords = $table.getCheckboxRecords()
        console.log('结束拖拽选择', selectRecords.length)
      }
    }
  }
})
</script>
