<template>
  <div>
    <vxe-button status="success" @click="saveEvent">保存</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #name_default="{ row }">
        <span v-if="row.isDisabled">{{ row.name }}</span>
        <vxe-input v-else v-model="row.name"></vxe-input>
      </template>

      <template #sex_default="{ row }">
        <span v-if="row.isDisabled">{{ row.sex }}</span>
        <vxe-select v-else v-model="row.sex" :options="sexList"></vxe-select>
      </template>

      <template #age_default="{ row }">
        <span v-if="row.isDisabled">{{ row.age }}</span>
        <vxe-input v-else v-model="row.age"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  isDisabled: boolean
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const sexList = ref([
  { label: '男', value: '男' },
  { label: '女', value: '女' }
])

const isRowDisableEdit = (row: RowVO) => {
  // 禁止编辑
  if (['产品经理', '设计师'].includes(row.role)) {
    return false
  }
  return true
}

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  showOverflow: true,
  keepSource: true,
  rowConfig: {
    keyField: 'id'
  },
  editConfig: {
    trigger: 'manual',
    mode: 'row',
    showStatus: true,
    beforeEditMethod ({ row }) {
      return isRowDisableEdit(row)
    }
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', editRender: { name: 'VxeInput' }, slots: { default: 'name_default' } },
    { field: 'sex', title: '性别', editRender: { name: 'VxeSelect', options: sexList.value }, slots: { default: 'sex_default' } },
    { field: 'age', title: '年龄', editRender: { name: 'VxeInput' }, slots: { default: 'age_default' } }
  ],
  data: []
})

const loadList = () => {
  // 模拟后端接口
  gridOptions.loading = true
  setTimeout(() => {
    const list: RowVO[] = [
      { id: 10001, name: '', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', isDisabled: false },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '', age: 22, address: '广州市天河区', isDisabled: false },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', isDisabled: false },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', isDisabled: false }
    ]
    list.forEach(row => {
      row.isDisabled = !isRowDisableEdit(row)
    })
    gridOptions.data = list
    gridOptions.loading = false
  }, 200)
}

const saveEvent = async () => {
  const $grid = gridRef.value
  if (!$grid) {
    return
  }
  const updateRecords = $grid.getUpdateRecords()
  if (updateRecords.length > 0) {
    console.log('保存数据', updateRecords)
    loadList()
    VxeUI.modal.message({
      content: '保存成功',
      status: 'success'
    })
  } else {
    VxeUI.modal.message({
      content: '数据未改动',
      status: 'warning'
    })
  }
}

loadList()
</script>
