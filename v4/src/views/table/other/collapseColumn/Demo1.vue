<template>
  <div>
    <vxe-table
      ref="tableRef"
      border
      height="400"
      :data="tableData"
    >
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-colgroup field="g1" title="分组1">
        <template #header="{ column }">
          <vxe-button mode="text" :icon="showGroup1 ? 'vxe-icon-square-minus' : 'vxe-icon-square-plus'" @click="handleGroup1"></vxe-button>
          <span>{{ column.title }}</span>
        </template>

        <vxe-column field="name" title="姓名" width="200"></vxe-column>
        <vxe-column field="role" title="岗位" width="200"></vxe-column>
        <vxe-column field="sex" title="性别" width="200"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="g2" title="分组2">
        <template #header="{ column }">
          <vxe-button mode="text" :icon="showGroup2 ? 'vxe-icon-square-minus' : 'vxe-icon-square-plus'" @click="handleGroup2"></vxe-button>
          <span>{{ column.title }}</span>
        </template>

        <vxe-column field="age" title="年龄" width="200"></vxe-column>
        <vxe-column field="rate" title="Rate" width="200"></vxe-column>
        <vxe-column field="address" title="地址" width="200"></vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const showGroup1 = ref(true)
const showGroup2 = ref(true)

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
  { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
  { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
  { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
  { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
])

const handleGroup1 = () => {
  const $table = tableRef.value
  if ($table) {
    showGroup1.value = !showGroup1.value
    if (showGroup1.value) {
      $table.showColumn(['role', 'sex'])
    } else {
      $table.hideColumn(['role', 'sex'])
    }
  }
}

const handleGroup2 = () => {
  const $table = tableRef.value
  if ($table) {
    showGroup2.value = !showGroup2.value
    if (showGroup2.value) {
      $table.showColumn(['rate', 'address'])
    } else {
      $table.hideColumn(['rate', 'address'])
    }
  }
}
</script>
