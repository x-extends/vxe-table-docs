<template>
  <div>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #checkbox1="{ row }">
        <vxe-checkbox v-model="row.checked1"></vxe-checkbox>
      </template>

      <template #checkbox2="{ row }">
        <vxe-checkbox v-model="row.checked2"></vxe-checkbox>
        <vxe-checkbox v-model="row.checked3"></vxe-checkbox>
      </template>
    </vxe-grid>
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
  num: number
  address: string
  checked1: boolean
  checked2: boolean
  checked3: boolean
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      columns: [
        { field: 'checkbox1', width: 60, slots: { default: 'checkbox1' } },
        { field: 'checkbox2', width: 100, slots: { default: 'checkbox2' } },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区', checked1: false, checked2: false, checked3: false },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区', checked1: false, checked2: false, checked3: false },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区', checked1: false, checked2: false, checked3: false }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
