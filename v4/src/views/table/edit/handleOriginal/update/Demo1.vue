<template>
  <div>
    <vxe-button status="success" @click="getUpdateEvent">获取已修改数据</vxe-button>
    <vxe-table
      border
      show-overflow
      height="400"
      :edit-config="editConfig"
      :data="tableData"
      @edit-closed="editClosedEvent"
    >
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="action" title="操作" width="140">
        <template #default="{ row }">
          <vxe-button mode="text" status="primary" @click="updateRow1(row)">修改1</vxe-button>
          <vxe-button mode="text" status="primary" @click="updateRow2(row)">修改2</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const updateRecords: RowVO[] = []

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
])

const editConfig = reactive<VxeTablePropTypes.EditConfig>({
  trigger: 'click',
  mode: 'cell'
})

const updateRow1 = (row: RowVO) => {
  row.name = `Name_${new Date().getTime()}`
  if (!updateRecords.some(item => item.id === row.id)) {
    updateRecords.push(row)
  }
}

const updateRow2 = (row: RowVO) => {
  row.age++
  if (!updateRecords.some(item => item.id === row.id)) {
    updateRecords.push(row)
  }
}

const editClosedEvent = ({ row }) => {
  if (!updateRecords.some(item => item.id === row.id)) {
    updateRecords.push(row)
  }
}

const getUpdateEvent = () => {
  VxeUI.modal.alert(`修改：${updateRecords.length} 行`)
}
</script>
