<template>
  <div>
    <vxe-table
      show-footer
      :row-config="{isHover: true}"
      :footer-data="footerData"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="名称" show-overflow="ellipsis"></vxe-column>
      <vxe-column field="role" title="角色" show-overflow></vxe-column>
      <vxe-column field="date" title="标题溢出，显示为 tooltip 标题溢出标题溢出标题溢出标题溢出标题溢出标题溢出标题溢出" show-header-overflow show-overflow="title" show-footer-overflow></vxe-column>
      <vxe-column field="rate" title="Rate" show-header-overflow="title">
        <template #header>
          <span>标题显示原生 title ___________________________</span>
        </template>
      </vxe-column>
      <vxe-column field="address" title="长标题长标题长标题长标题长标题长标题长标题长标题长标题" width="160"></vxe-column>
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
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { name: '张三1', role: '前端', date: '内容显示原生 title 内容显示原生 title', rate: 5, address: '上海市浦东新区' },
      { name: '内容超出隐藏，不显示提示信息xxxxxxxxxxxxxxxxxxx', role: '后端', date: '2020-02-22', rate: 2, address: '详细地址信息\n提示文本换行\n换行内容' },
      { name: '王五3', role: '内容超出一行显示为 tooltip xxxxxxxxxxxxxx 内容超出一行显示为 tooltip xxxxxxxxxxxxxx', date: '2020-01-01', rate: 0, address: '详细地址信息\n提示文本换行\n换行内容' },
      { name: '赵六4', role: '设计师', date: '2020-02-23', rate: 1, address: '北京市朝阳区' },
      { name: '张三5', role: '前端', date: '2020-01-20', rate: 3, address: '详细地址信息\n提示文本换行\n换行内容' }
    ]

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', date: '说明 xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx长文本内容长文本内容xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', rate: '不想换行不想换行不想换行不想换行不想换行不想换行不想换行不想换行' }
    ]

    return {
      tableData,
      footerData
    }
  }
})
</script>
