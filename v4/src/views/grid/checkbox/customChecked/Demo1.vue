<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #checked1_header>
        <vxe-checkbox v-model="isAllChecked1" :indeterminate="isIndeterminate1" @change="changeAll1Event"></vxe-checkbox>
      </template>
      <template #checked1_default="{ row }">
        <vxe-checkbox v-model="row.checked1" @change="updateChecked1State"></vxe-checkbox>
      </template>

      <template #checked2_header>
        <vxe-checkbox v-model="isAllChecked2" :indeterminate="isIndeterminate2" @change="changeAll2Event"></vxe-checkbox>
      </template>
      <template #checked2_default="{ row }">
        <vxe-checkbox v-model="row.checked2" @change="updateChecked2State"></vxe-checkbox>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  checked1: boolean
  checked2: boolean
}

// 全选状态（true: 全选, false: 全不选）
const isAllChecked1 = ref(false)
const isAllChecked2 = ref(false)

// 半选状态（true: 部分选中, false: 非部分选中）
const isIndeterminate1 = ref(false)
const isIndeterminate2 = ref(false)

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  height: 500,
  rowConfig: {
    keyField: 'id',
    isHover: true
  },
  columns: [
    { field: 'checked1', title: '', width: 60, slots: { header: 'checked1_header', default: 'checked1_default' } },
    { field: 'name', title: '姓名' },
    { field: 'checked2', title: '', width: 60, slots: { header: 'checked2_header', default: 'checked2_default' } },
    { field: 'role', title: '岗位' },
    { field: 'sex', title: '性别' },
    { field: 'address', title: '地址' }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', checked1: false, checked2: false },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10007, name: '王五7', role: '产品经理', sex: '女', age: 38, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10008, name: '赵六8', role: '设计师', sex: '男', age: 24, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 35, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10010, name: '李四10', role: '开发工程师', sex: '女', age: 31, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10011, name: '王五11', role: '产品经理', sex: '女', age: 45, address: '上海市浦东新区', checked1: false, checked2: false },
    { id: 10012, name: '赵六12', role: '测试工程师', sex: '男', age: 39, address: '广州市天河区', checked1: false, checked2: false },
    { id: 10013, name: '张三13', role: '开发工程师', sex: '女', age: 38, address: '上海市浦东新区', checked1: false, checked2: false }
  ]
})

// 更新第一列复选框的全选和半选状态
const updateChecked1State = () => {
  const { data = [] } = gridOptions
  const total = data.length
  if (total === 0) {
    isAllChecked1.value = false
    isIndeterminate1.value = false
    return
  }

  const checkedCount = data.filter(row => row.checked1).length
  isAllChecked1.value = checkedCount === total
  isIndeterminate1.value = checkedCount > 0 && checkedCount < total
}

// 更新第二列复选框的全选和半选状态
const updateChecked2State = () => {
  const { data = [] } = gridOptions
  const total = data.length
  if (total === 0) {
    isAllChecked2.value = false
    isIndeterminate2.value = false
    return
  }

  const checkedCount = data.filter(row => row.checked2).length
  isAllChecked2.value = checkedCount === total
  isIndeterminate2.value = checkedCount > 0 && checkedCount < total
}

// 全选/取消全选第一列
const changeAll1Event = () => {
  const { data = [] } = gridOptions
  const newValue = isAllChecked1.value
  data.forEach(row => {
    row.checked1 = newValue
  })
  // 批量更新后手动更新一次状态（避免循环中频繁触发，直接最后同步状态）
  updateChecked1State()
}

// 全选/取消全选第二列
const changeAll2Event = () => {
  const { data = [] } = gridOptions
  const newValue = isAllChecked2.value
  data.forEach(row => {
    row.checked2 = newValue
  })
  updateChecked2State()
}

updateChecked1State()
updateChecked2State()
</script>
