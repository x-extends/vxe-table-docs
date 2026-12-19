<template>
  <div>
    <vxe-button @click="openEvent">高级导入</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #importDefault>
        <vxe-notice-bar loop content="自定义默认区域，可以灵活的定制自定义功能" style="background: palegreen;"></vxe-notice-bar>
      </template>
      <template #importFooter="{ options }">
        <vxe-button @click="cancelEvent">取消</vxe-button>
        <vxe-button status="primary" @click="customImport(options)">自定义导入</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeTablePropTypes } from 'vxe-table'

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
  height: 500,
  showFooter: true,
  importConfig: {
    slots: {
      default: 'importDefault',
      footer: 'importFooter'
    }
  },
  columns: [
    { field: 'seq', type: 'seq', width: 70 },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ],
  footerData: [
    { seq: '合计', sex: '666', age: '999' },
    { seq: '平均', sex: '888', age: '333' }
  ]
})

const openEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.openImport()
  }
}
const cancelEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.closeImport()
  }
}

const customImport = (options: VxeTablePropTypes.ImportConfig) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.importData(options)
  }
}
</script>
