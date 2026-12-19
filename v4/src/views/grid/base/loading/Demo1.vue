<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  loading: true,
  height: 300,
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', sortable: true },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址', showOverflow: true }
  ],
  data: []
})
</script>
