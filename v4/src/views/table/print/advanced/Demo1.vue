<template>
  <div>
    <vxe-button @click="printEvent">高级打印</vxe-button>
    <vxe-table
      ref="tableRef"
      show-footer
      :merge-cells="mergeCells"
      :merge-footer-cells="mergeFooterCells"
      :print-config="printConfig"
      :footer-data="footerData"
      :data="tableData"
    >
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-colgroup title="分组1">
        <vxe-column field="name" title="姓名"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup title="分组2">
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="age" title="年龄"></vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const tableRef = ref<VxeTableInstance>()

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
])

const footerData = ref([
  { seq: '合计', name: '45', sex: '666', age: '999' },
  { seq: '平均', name: '98', sex: '888', age: '333' }
])

const mergeCells = ref<VxeTablePropTypes.MergeCells>([
  { row: 1, col: 1, colspan: 2, rowspan: 1 }
])

const mergeFooterCells = ref<VxeTablePropTypes.MergeFooterCells>([
  { row: 0, col: 1, colspan: 2, rowspan: 1 }
])

const printConfig = reactive<VxeTablePropTypes.PrintConfig>({
  sheetName () {
    return `打印标题${Date.now()}`
  }
})

const printEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.openPrint()
  }
}
</script>
