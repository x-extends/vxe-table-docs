<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  num: number | null
  float: number | null
  integer: number | null
  money: number | null
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 180, editRender: { name: 'VxeInput' } },
        { field: 'num', title: '数字', width: 180, editRender: { name: 'VxeNumberInput' } },
        { field: 'integer', title: '整数', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'integer' } } },
        { field: 'float', title: '小数', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'float' } } },
        { field: 'money', title: '金额', align: 'right', width: 180, editRender: { name: 'VxeNumberInput', props: { type: 'amount', align: 'right', showCurrency: true } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', num: null, integer: null, float: null, money: 10000 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', num: 22, integer: 23, float: 22.35, money: null },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', num: 32, integer: null, float: null, money: null }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
