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
  sex: string | string[] | null
}

export default Vue.extend({
  data () {
    const sexCellRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatSelect',
      options: [
        { label: '女', value: '0' },
        { label: '男', value: '1' }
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
        { field: 'sex', title: '性别', width: 300, cellRender: sexCellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: null },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '0' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '1' },
        { id: 10004, name: '赵六4', role: '测试工程师', sex: ['1'] },
        { id: 10005, name: '张三5', role: '开发工程师', sex: ['1', '0'] }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
