<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #customFooter>
        <vxe-button status="info" @click="resetEvent">重置</vxe-button>
        <vxe-button status="success" @click="confirmEvent">自定义确认</vxe-button>
        <vxe-button status="error" @click="cancelAllEvent">自定义取消</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  rowConfig: {
    keyField: 'id'
  },
  customConfig: {
    mode: 'drawer',
    slots: {
      footer: 'customFooter'
    }
  },
  toolbarConfig: {
    custom: true
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ]
})

const resetEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.resetCustom(true)
    $grid.closeCustom()
  }
}

const confirmEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.saveCustom()
    $grid.closeCustom()
  }
}

const cancelAllEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.closeCustom()
  }
}
</script>
