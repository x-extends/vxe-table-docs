<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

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
  num5: number | null
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'age', title: '整数', filterRender: { name: 'VxeNumberInput', props: { type: 'integer', clearable: true } } },
        { field: 'num1', title: '数值', filterRender: { name: 'VxeNumberInput', props: { clearable: true } } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', num1: 5.66, num2: 10000000, num3: 10000000, num4: 10000000, num5: 1000 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', num1: -2.33, num2: -20000, num3: -20000, num4: -20000, num5: 0.1 },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', num1: 2.33, num2: null, num3: null, num4: null, num5: 500.2 },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', num1: 0, num2: 0, num3: 0, num4: 0, num5: 90.6847 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
