<template>
  <div>
    最小化：<vxe-switch v-model="printConfig.modelOptions.showMinimize" />
    最大化：<vxe-switch v-model="printConfig.modelOptions.showMaximize" />
    拖拽调整：<vxe-switch v-model="printConfig.modelOptions.resize" />
    全屏打开：<vxe-switch v-model="printConfig.modelOptions.fullscreen" />

    <vxe-button
      status="primary"
      @click="openEvent"
    >
      高级打印
    </vxe-button>
    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridInstance, VxeTablePropTypes, VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const printConfig = reactive<VxeWithRequired<VxeTablePropTypes.PrintConfig<RowVO>, 'modelOptions'>>({
  modelOptions: {
    title: '正在打印',
    width: 1000,
    height: 600,
    fullscreen: false,
    remember: false,
    showMinimize: true,
    showMaximize: true,
    resize: true
  }
})

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  showFooter: true,
  mergeCells: [
    { row: 1, col: 2, colspan: 2, rowspan: 1 }
  ],
  mergeFooterCells: [
    { row: 0, col: 2, colspan: 2, rowspan: 1 }
  ],
  printConfig,
  columns: [
    { field: 'seq', type: 'seq', width: 70 },
    { field: 'checkbox', type: 'checkbox', width: 70 },
    {
      title: '分组1',
      children: [
        { field: 'name', title: '姓名' }
      ]
    },
    {
      title: '分组2',
      children: [
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ]
    }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ],
  footerData: [
    { seq: '合计', name: '45', sex: '666', age: '999' },
    { seq: '平均', name: '98', sex: '888', age: '333' }
  ]
})

const openEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.openPrint()
  }
}
</script>
