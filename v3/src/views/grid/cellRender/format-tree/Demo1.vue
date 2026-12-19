<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  city: string | string[] | null
}

export default Vue.extend({
  data () {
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

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'city', title: '城市', width: 300, cellRender: cityCellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', city: null },
        { id: 10002, name: '李四2', role: '测试工程师', city: '1-2' },
        { id: 10003, name: '王五3', role: '产品经理', city: '1-1' },
        { id: 10004, name: '赵六4', role: '开发工程师', city: ['1-1', '2-1'] }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
