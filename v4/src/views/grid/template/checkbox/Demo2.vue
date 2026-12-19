<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const toggleAllCheckboxEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.toggleAllCheckboxRow()
  }
}

const toggleCheckboxEvent = (row) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.toggleCheckboxRow(row)
  }
}

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  columns: [
    {
      type: 'checkbox',
      width: 60,
      slots: {
        header ({ checked, indeterminate }) {
          return <span class="custom-checkbox" onClick={ toggleAllCheckboxEvent }>
            {
              indeterminate
                ? <i class="vxe-icon-square-minus-fill"></i>
                : (
                    checked ? <i class="vxe-icon-square-checked-fill"></i> : <i class="vxe-icon-checkbox-unchecked"></i>
                  )
            }
          </span>
        },
        checkbox ({ row, checked, indeterminate }) {
          return <span class="custom-checkbox" onClick={ () => toggleCheckboxEvent(row) }>
            {
              indeterminate
                ? <i class="vxe-icon-square-minus-fill"></i>
                : (
                    checked ? <i class="vxe-icon-square-checked-fill"></i> : <i class="vxe-icon-checkbox-unchecked"></i>
                  )
            }
          </span>
        }
      }
    },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'num', title: '数量' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' }
  ]
})
</script>
