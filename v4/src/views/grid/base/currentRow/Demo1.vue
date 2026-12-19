<template>
  <div>
    <p>
      <vxe-button @click="selectRowEvent">设置第二行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">取消选中</vxe-button>
      <vxe-button @click="getCurrentEvent">获取高亮行</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions" v-on="gridEvents"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI } from 'vxe-table'
import type { VxeGridInstance, VxeGridProps, VxeGridListeners } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  sex: string
  age: number
  content: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  height: 300,
  rowConfig: {
    isCurrent: true,
    isHover: true
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址', showOverflow: true }
  ],
  data: [
    { name: '张三1', role: '开发工程师', sex: '男', age: 28, content: '上海市浦东新区' },
    { name: '李四2', role: '测试工程师', sex: '女', age: 41, content: '广州市天河区' },
    { name: '王五3', role: '产品经理', sex: '男', age: 32, content: '上海市浦东新区' },
    { name: '赵六4', role: '设计师', sex: '女', age: 24, content: '上海市浦东新区' }
  ]
})

const gridEvents: VxeGridListeners<RowVO> = {
  currentRowChange ({ rowIndex }) {
    console.log(`行选中事件 ${rowIndex}`)
  }
}

const selectRowEvent = () => {
  const $grid = gridRef.value
  if ($grid && gridOptions.data) {
    $grid.setCurrentRow(gridOptions.data[1])
  }
}

const clearSelectEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.clearCurrentRow()
  }
}

const getCurrentEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    VxeUI.modal.alert(JSON.stringify($grid.getCurrentRecord()))
  }
}
</script>
