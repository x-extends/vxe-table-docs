<template>
  <div>
    <vxe-table
      show-footer
      :row-config="{useKey: true}"
      :column-config="{useKey: true}"
      :footer-data="footerData"
      :tooltip-config="tooltipConfig"
      :header-tooltip-config="headerTooltipConfig"
      :footer-tooltip-config="footerTooltipConfig"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="名称"></vxe-column>
      <vxe-column field="role" title="角色"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
      <vxe-column field="rate" title="Rate"></vxe-column>
      <vxe-column field="address" title="地址" width="160"></vxe-column>
      <vxe-column type="html" field="content" title="Content" width="200"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  date: string
  rate: number
  address: string
  content: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { name: '张三1', role: '前端', date: '2020-02-28', rate: 5, address: '上海市浦东新区', content: 'xxxxx1<br>换行换行11111111111' },
      { name: '李四2', role: '后端', date: '2020-02-22', rate: 2, address: '广州市天河区', content: 'xxxxx1<br>换行换行2' },
      { name: '王五3', role: '前端', date: '2020-01-01', rate: 0, address: '深圳市南山区', content: 'xxxxx1<br>换行换行<br>3333' },
      { name: '赵六4', role: '设计师', date: '2020-02-23', rate: 1, address: '北京市朝阳区', content: 'xxxxx1<br>换行换行4' },
      { name: '张三5', role: '前端', date: '2020-01-20', rate: 3, address: '杭州市西湖区', content: 'xxxxx1<br>换行换行55' }
    ]

    const headerTooltipConfig: VxeTablePropTypes.HeaderTooltipConfig<RowVO> = {
      showAll: true,
      enterable: true,
      contentMethod: ({ column }) => {
        const { field, title } = column
        // 重写默认的提示内容
        if (field === 'date' || field === 'rate') {
          return `自定义表头：${title}`
        }
        // 其余的单元格使用默认行为
        return null
      }
    }

    const tooltipConfig: VxeTablePropTypes.TooltipConfig<RowVO> = {
      showAll: true,
      enterable: true,
      contentMethod: ({ column, row }) => {
        const { field } = column
        // 重写默认的提示内容
        if (field === 'date' || field === 'rate') {
          return `自定义单元格：${row[field]}`
        }
        // 其余的单元格使用默认行为
        return null
      }
    }

    const footerTooltipConfig: VxeTablePropTypes.FooterTooltipConfig<RowVO> = {
      showAll: true,
      enterable: true,
      contentMethod: ({ column, row }) => {
        const { field } = column
        // 重写默认的提示内容
        if (field === 'date' || field === 'rate') {
          return `自定义表尾：${row[field]}`
        }
        // 其余的单元格使用默认行为
        return null
      }
    }

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', date: '2020-09-05', rate: 999.8 }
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
