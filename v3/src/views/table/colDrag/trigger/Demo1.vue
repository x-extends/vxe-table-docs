<template>
  <div>
    <vxe-table
      border
      :column-config="columnConfig"
      :column-drag-config="columnDragConfig"
      :data="tableData">
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="name" title="岗位"></vxe-column>
      <vxe-colgroup field="group1" title="分组1">
        <vxe-column field="size" title="性别"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="group6" title="分组1">
        <vxe-colgroup field="group9" title="分组9">
          <vxe-column field="age" title="年龄"></vxe-column>
          <vxe-column field="address" title="地址"></vxe-column>
        </vxe-colgroup>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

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
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const columnConfig: VxeTablePropTypes.ColumnConfig<RowVO> = {
      drag: true
    }

    const columnDragConfig: VxeTablePropTypes.ColumnDragConfig<RowVO> = {
      isCrossDrag: true,
      showGuidesStatus: true,
      showIcon: false,
      trigger: 'cell'
    }

    return {
      tableData,
      columnConfig,
      columnDragConfig
    }
  }
})
</script>
