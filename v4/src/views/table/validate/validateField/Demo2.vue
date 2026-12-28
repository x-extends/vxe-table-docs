<template>
  <div>
    <vxe-button status="primary" @click="batchValidField('role')">校验一整列 role</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      height="300"
      :data="tableData"
      :edit-rules="validRules"
      :valid-config="validConfig"
      :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="role" title="岗位" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="date" title="日期" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column title="操作" width="260">
        <template #default="{ row }">
          <vxe-button mode="text" status="primary" @click="validField(row)">校验 role</vxe-button>
          <vxe-button mode="text" status="primary" @click="validMultiFiled(row)">校验 name,role</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="tsx" setup>
import { ref, reactive } from 'vue'
import { VxeUI, VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '', sex: '0', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
  { id: 10003, name: '', role: '', sex: '', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
  { id: 10005, name: '', role: '', sex: '1', age: 30, address: '深圳市南山区' },
  { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
])

const validRules = ref<VxeTablePropTypes.EditRules<RowVO>>({
  name: [
    { required: true, message: '必须填写' }
  ],
  role: [
    { required: true, message: '必须填写' }
  ]
})

const validConfig = reactive<VxeTablePropTypes.ValidConfig<RowVO>>({
  msgMode: 'full'
})

const validField = async (row: RowVO) => {
  const $table = tableRef.value
  if ($table) {
    const errMap = await $table.fullValidateField(row, 'role')
    if (errMap) {
      VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
    } else {
      VxeUI.modal.message({ status: 'success', content: '校验成功！' })
    }
  }
}

const validMultiFiled = async (row: RowVO) => {
  const $table = tableRef.value
  if ($table) {
    const errMap = await $table.fullValidateField(row, ['name', 'role'])
    if (errMap) {
      VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
    } else {
      VxeUI.modal.message({ status: 'success', content: '校验成功！' })
    }
  }
}

const batchValidField = async (field: string) => {
  const $table = tableRef.value
  if ($table) {
    const data = $table.getFullData()
    const errMap = await $table.fullValidateField(data, field)
    if (errMap) {
      VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
    } else {
      VxeUI.modal.message({ status: 'success', content: '校验成功！' })
    }
  }
}
</script>
