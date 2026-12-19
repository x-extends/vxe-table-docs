<template>
  <div>
    <vxe-table
      border
      show-footer
      show-overflow
      show-header-overflow
      show-footer-overflow
      height="500"
      :row-config="{useKey: true, isHover: true}"
      :column-config="{useKey: true}"
      :tooltip-config="tooltipConfig"
      :header-tooltip-config="headerTooltipConfig"
      :footer-tooltip-config="footerTooltipConfig"
      :footer-data="footerData"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="名称"></vxe-column>
      <vxe-column field="role" title="长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
      <vxe-colgroup title="基本信息">
        <vxe-colgroup field="age">
          <template #header>
            <span>ffffffffffffffffffffffffffffffffffffffffffffffffffff</span>
          </template>
        </vxe-colgroup>
        <vxe-colgroup title="详细信息">
          <vxe-column type="html" field="address" title="详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息" width="160"></vxe-column>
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
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
    ]

    const headerTooltipConfig: VxeTablePropTypes.HeaderTooltipConfig<RowVO> = {
      enterable: false
    }

    const tooltipConfig: VxeTablePropTypes.TooltipConfig<RowVO> = {
      enterable: false
    }

    const footerTooltipConfig: VxeTablePropTypes.FooterTooltipConfig<RowVO> = {
      enterable: false
    }

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', role: '长文本长文本长文本长文本长文本长文本', sex: '11111111111111111111111111111111111111111111111111111111' }
    ]

    return {
      tableData,
      tooltipConfig,
      headerTooltipConfig,
      footerTooltipConfig,
      footerData
    }
  }
})
</script>
