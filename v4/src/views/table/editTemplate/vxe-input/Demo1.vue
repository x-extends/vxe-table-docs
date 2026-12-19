<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="editConfig"
      :data="tableData"
    >
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name"></vxe-input>
        </template>
        <template #default="{ row }">
          <span>{{ row.name }}</span>
        </template>
      </vxe-column>
      <vxe-column field="role" title="岗位" :edit-render="{}">
        <template #edit="{ row, column }">
          <vxe-input v-model="row.role" clearable show-word-count @input="roleInput($event, row, column)"></vxe-input>
        </template>
        <template #default="{ row }">
          <span>{{ row.num }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue'
import { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  address: string
}

const editConfig = reactive<VxeTablePropTypes.EditConfig<RowVO>>({
  mode: 'row',
  trigger: 'click'
})

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '女', address: '深圳市南山区' }
])

const roleInput = (eventParams, row, column) => {
  console.log('input', row, column.field, eventParams.value)
}
</script>
