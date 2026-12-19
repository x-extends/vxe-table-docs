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
  age: number
  address: string
  num1: number | null
  num2: number | null
  num3: number | null
  num4: number | null
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell',
        showStatus: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
        { field: 'num1', title: '数值', editRender: { name: 'VxeNumberInput', props: { floatContent: '千' } } },
        { field: 'num2', title: '数值（负数标红）', editRender: { name: 'VxeNumberInput', showNegativeStatus: true, props: { floatContent: '万' } } },
        { field: 'num3', title: '货币', align: 'right', sortable: true, editRender: { name: 'VxeNumberInput', props: { type: 'amount', align: 'right', floatContent: '万', showCurrency: true } } },
        { field: 'num4', title: '货币（负数标红）', align: 'right', sortable: true, editRender: { name: 'VxeNumberInput', showNegativeStatus: true, props: { type: 'amount', align: 'right', showCurrency: true } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', num1: 10000000, num2: 10000000, num3: 10000000, num4: 10000000 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', num1: -20000, num2: -20000, num3: -20000, num4: -20000 },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', num1: null, num2: null, num3: null, num4: null },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', num1: 0, num2: 0, num3: 0, num4: 0 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
