<template>
  <div>
    <vxe-table
      show-overflow
      show-header-overflow
      show-footer-overflow
      show-footer
      height="300"
      :row-config="{useKey: true}"
      :column-config="{useKey: true}"
      :footer-data="footerData"
      :tooltip-config="tooltipConfig"
      :header-tooltip-config="headerTooltipConfig"
      :footer-tooltip-config="footerTooltipConfig"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="NameNameNameNameNameNameNameNameNameNameNameNameNameName"></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址" width="160"></vxe-column>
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
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区上海市浦东新区上海市浦东新区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 57, address: '上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区' },
      { id: 10005, name: '张三5', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区' },
      { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 39, address: '深圳市南山区深圳市南山区深圳市南山区深圳市南山区深圳市南山区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 36, address: '广州市天河区广州市天河区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', age: 45, address: '上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区' }
    ]

    const headerTooltipConfig: VxeTablePropTypes.HeaderTooltipConfig<RowVO> = {
      theme: 'dark',
      maxWidth: 200,
      maxHeight: 100
    }

    const tooltipConfig: VxeTablePropTypes.TooltipConfig<RowVO> = {
      theme: 'light',
      maxWidth: 400,
      maxHeight: 300
    }

    const footerTooltipConfig: VxeTablePropTypes.FooterTooltipConfig<RowVO> = {
      theme: 'light',
      maxWidth: 200,
      maxHeight: 100
    }

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', role: 'DevelopDevelopDeveloppDevelopDevelopDevelopDevelop', age: 3 }
    ]

    return {
      tooltipConfig,
      headerTooltipConfig,
      footerTooltipConfig,
      tableData,
      footerData
    }
  }
})
</script>
