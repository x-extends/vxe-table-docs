<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions" v-on="gridEvents"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeGridListeners } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  attr3: number
  attr4: number
  attr5: number
  attr6: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  columnConfig: {
    resizable: true
  },
  mergeCells: [],
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名' },
    {
      field: 'sex',
      title: '性别',
      filters: [
        { label: '男', value: '男' },
        { label: '女', value: '女' }
      ]
    },
    { field: 'age', title: '年龄' },
    { field: 'role', title: '岗位' },
    { field: 'address', title: '地址' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 46, attr3: 22, attr4: 100, attr5: 66, attr6: 86, address: '广州市天河区' },
    { id: 10002, name: '李四2', role: '产品经理', sex: '女', age: 46, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '深圳市南山区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 38, attr3: 22, attr4: 0, attr5: 0, attr6: 0, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 38, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' },
    { id: 10005, name: '张三5', role: '设计师', sex: '女', age: 28, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '深圳市南山区' },
    { id: 10006, name: '李四6', role: '设计师', sex: '男', age: 28, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' },
    { id: 10007, name: '王五7', role: '测试工程师', sex: '女', age: 28, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' },
    { id: 10008, name: '赵六8', role: '测试工程师', sex: '男', age: 30, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' }
  ]
})

const gridEvents: VxeGridListeners = {
  initRendered () {
    updateColSpan()
  },
  filterChange () {
    updateColSpan()
  }
}

/**
 * 生成合并指定列通用函数
 */
const calculateColumnSpans = (data: RowVO[], field: string, colIndex: number) => {
  const result: {
    row: number
    col: number
    rowspan: number
    colspan: number
  }[] = []
  let currentValue = null
  let startIndex = 0
  let spanCount = 0
  for (let i = 0; i <= data.length; i++) {
    if (i === data.length || (i < data.length && data[i][field] !== currentValue)) {
      if (currentValue !== null && spanCount > 1) {
        result.push({
          row: startIndex,
          col: colIndex,
          rowspan: spanCount,
          colspan: 1
        })
      }
      if (i < data.length) {
        currentValue = data[i][field]
        startIndex = i
        spanCount = 1
      }
    } else {
      spanCount++
    }
  }
  return result
}

const updateColSpan = () => {
  const $grid = gridRef.value
  if ($grid) {
    const { visibleData } = $grid.getTableData()
    gridOptions.mergeCells = calculateColumnSpans(visibleData, 'role', 4)
  }
}
</script>
