<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions" v-on="gridEvents">
      <template #name_edit="{ row, column }">
        <vxe-input v-model="row[column.field]" :disabled="disabledName"></vxe-input>
      </template>

      <template #sex_edit="{ row, column }">
        <vxe-input v-model="row[column.field]" :disabled="disabledName"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridProps, VxeGridListeners, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const disabledName = ref(false)

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  showOverflow: true,
  loading: false,
  rowConfig: {
    keyField: 'id'
  },
  editConfig: {
    trigger: 'click',
    mode: 'cell'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', editRender: { name: 'VxeInput' }, slots: { edit: 'name_edit' } },
    { field: 'sex', title: '性别', editRender: { name: 'VxeInput' }, slots: { edit: 'sex_edit' } },
    { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ]
})

const gridEvents: VxeGridListeners = {
  cellClick ({ row, column }) {
    const $grid = gridRef.value
    if ($grid) {
      const editInfo = $grid.getEditCell()
      // 如果是已经是编辑状态
      if (editInfo && editInfo.row === row && editInfo.column.field === column.field) {
        return
      }
    }
    // 模拟异步判断
    gridOptions.loading = true
    disabledName.value = true
    setTimeout(() => {
      disabledName.value = row.name === '李四2'
      gridOptions.loading = false
    }, 300)
  }
}
</script>
