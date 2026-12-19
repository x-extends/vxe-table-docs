<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="city" title="City" width="300" :cell-render="cityCellRender"></vxe-column>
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
  city: string | string[] | null
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', city: null },
      { id: 10002, name: '李四2', role: '测试工程师', city: '1-2' },
      { id: 10003, name: '王五3', role: '产品经理', city: '1-1' },
      { id: 10004, name: '赵六4', role: '开发工程师', city: ['1-1', '2-1'] }
    ]

    const cityCellRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatTreeSelect',
      options: [
        {
          label: '广东省',
          value: '1',
          children: [
            { label: '深圳市', value: '1-1' },
            { label: '广州市', value: '1-2' }
          ]
        },
        {
          label: '北京',
          value: '2',
          children: [
            { label: '东城区', value: '2-1' },
            { label: '西城区', value: '2-2' }
          ]
        }
      ]
    }

    return {
      tableData,
      cityCellRender
    }
  }
})
</script>
