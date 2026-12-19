<template>
  <div>
    <vxe-radio-group v-model="gridOptions.editConfig.mode">
      <vxe-radio-button checked-value="cell" content="单元格模式"></vxe-radio-button>
      <vxe-radio-button checked-value="row" content="行编模式"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <template v-if="hasEditStatus(row)">
          <vxe-button @click="saveRowEvent(row)">保存</vxe-button>
          <vxe-button @click="cancelRowEvent()">取消</vxe-button>
        </template>
        <template v-else>
          <vxe-button @click="editRowEvent(row)">编辑</vxe-button>
        </template>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const gridOptions = reactive<VxeWithRequired<VxeGridProps<RowVO>, 'editConfig'>>({
  border: true,
  showOverflow: true,
  loading: false,
  height: 400,
  rowConfig: {
    keyField: 'id'
  },
  editConfig: {
    trigger: 'click',
    mode: 'cell'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
    { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
    { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } },
    { title: '操作', slots: { default: 'action' } }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
  ]
})

const hasEditStatus = (row: RowVO) => {
  const $grid = gridRef.value
  if ($grid) {
    return $grid.isEditByRow(row)
  }
}

const editRowEvent = (row: RowVO) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.setEditRow(row)
  }
}

const saveRowEvent = (row: RowVO) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.clearEdit().then(() => {
      gridOptions.loading = true
      setTimeout(() => {
        gridOptions.loading = false
        VxeUI.modal.message({ content: `保存成功！name=${row.name}`, status: 'success' })
      }, 300)
    })
  }
}

const cancelRowEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.clearEdit()
  }
}
</script>
