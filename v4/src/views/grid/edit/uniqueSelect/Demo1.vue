<template>
  <div>
    <vxe-toolbar>
      <template #buttons>
        <vxe-button @click="insertEvent()">新增</vxe-button>
      </template>
    </vxe-toolbar>

    <vxe-grid ref="gridRef" v-bind="gridOptions" v-on="gridEvents">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text"></vxe-input>
      </template>
      <template #role_default="{ row }">
        <span>{{ formatRole(row) }}</span>
      </template>
      <template #role_edit="{ row }">
        <vxe-select v-model="row.role" clearable transfer @change="roleChangeEvent">
          <vxe-option v-for="item in roleList" :key="item.value" :value="item.value" :label="item.label" :disabled="item.disabled"></vxe-option>
        </vxe-select>
      </template>
      <template #date13_edit="{ row }">
        <vxe-date-picker v-model="row.date13" type="date" transfer></vxe-date-picker>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref, nextTick } from 'vue'
import { VxeGridInstance, VxeGridListeners, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  age: number
  address: string
  date12: string
  date13: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const roleList = ref([
  { label: '前端', value: '1', disabled: false },
  { label: '后端', value: '2', disabled: false },
  { label: '项目经理', value: '3', disabled: false },
  { label: '设计师', value: '4', disabled: false },
  { label: '运维', value: '5', disabled: false }
])

const formatRole = (row: RowVO) => {
  const item = roleList.value.find(item => item.value === row.role)
  return item ? item.label : row.role
}

const insertEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    const record = {}
    $grid.insert(record)
  }
}

const updateRoleList = () => {
  const $grid = gridRef.value
  if ($grid) {
    // 获取表格中的全量数据
    const fullData = $grid.getFullData()
    roleList.value.forEach(item => {
      if (item.value) {
        // 如果当前选项已经被选过，则禁用
        item.disabled = fullData.some(row => row.role === item.value)
      }
    })
  }
}

const roleChangeEvent = () => {
  updateRoleList()
}

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  showOverflow: true,
  maxHeight: 400,
  columnConfig: { resizable: true },
  editConfig: { trigger: 'click', mode: 'row' },
  columns: [
    { type: 'seq', width: 60 },
    { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
    { field: 'role', title: '岗位', editRender: {}, slots: { default: 'role_default', edit: 'role_edit' } },
    { field: 'date13', title: '日期', editRender: {}, slots: { edit: 'date13_edit' } }
  ],
  data: [
    { id: 10001, name: '张三1', nickname: 'T1', role: '1', age: 28, address: '深圳市南山区', date12: '', date13: '' },
    { id: 10002, name: '李四2', nickname: 'T2', role: '2', age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20' }
  ]
})

nextTick(() => {
  updateRoleList()
})

const gridEvents: VxeGridListeners<RowVO> = {
  editActivated () {
    // 激活编辑时检查剩余选项是否可选择
    updateRoleList()
  }
}
</script>
