<template>
  <div>
    <vxe-button status="primary" @click="toggleReadonly">切换</vxe-button>

    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGridProps, VxeTablePropTypes, VxeColumnPropTypes, VxeWithRequired } from 'vxe-table'
import type { VxeSelectProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
}

const sexEditRender = reactive<VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps>>({
  name: 'VxeSelect',
  options: [
    { label: '女', value: '女' },
    { label: '男', value: '男' }
  ]
})

const gridOptions = reactive<VxeWithRequired<VxeGridProps<RowVO>, 'editConfig'>>({
  border: true,
  showOverflow: true,
  rowConfig: {
    keyField: 'id'
  },
  editConfig: {
    enabled: true,
    trigger: 'click',
    mode: 'row'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', minWidth: 200, editRender: { name: 'VxeInput' } },
    { field: 'sex', title: '性别', width: 200, editRender: sexEditRender },
    { field: 'age', title: '年龄', minWidth: 200, editRender: { name: 'VxeNumberInput' } }
  ],
  data: [
    { id: 10001, name: '张三1', role: 'role2', sex: '', age: 24 },
    { id: 10002, name: '李四2', role: 'role10', sex: '女', age: 24 },
    { id: 10003, name: '王五3', role: 'role200', sex: '男', age: 24 }
  ]
})

const toggleReadonly = () => {
  gridOptions.editConfig.enabled = !gridOptions.editConfig.enabled
}
</script>
