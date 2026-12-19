<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx" setup>
import { ref, reactive } from 'vue'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'
import { VxeNumberInput } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string,
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  columns: [
    { type: 'checkbox', width: 60 },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'num', title: '数量' },
    {
      field: 'age',
      title: '年龄',
      filters: [
        { data: '' }
      ],
      filterMethod ({ option, cellValue }) {
        return option.data === cellValue
      },
      slots: {
        filter ({ column }) {
          return column.filters.map((option, index) => {
            return <vxe-number-input v-model={option.data} key={index} onChange={() => { changeAgeFilterEvent(option) }}></vxe-number-input>
          })
        }
      }
    },
    { field: 'address', title: '地址' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' }
  ]
})

const changeAgeFilterEvent = (option: any) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.updateFilterOptionStatus(option, !!option.data)
  }
}
</script>
