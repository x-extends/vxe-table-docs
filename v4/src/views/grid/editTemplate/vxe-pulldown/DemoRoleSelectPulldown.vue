<template>
  <vxe-pulldown v-model="showPopup" class="role-select-pulldown" :popup-config="{ trigger: 'manual' }" show-popup-shadow>
    <template #default>
      <vxe-input :model-value="modelValue" prefix-icon="vxe-icon-company" @focus="focusEvent"></vxe-input>
    </template>
    <template #dropdown>
      <div class="dropdown-table-body">
        <vxe-grid v-bind="gridOptions" @cell-click="cellClickEvent"></vxe-grid>
      </div>
    </template>
  </vxe-pulldown>
</template>

<script lang="ts" setup>
import { nextTick, ref, reactive } from 'vue'
import { VxeGridProps, VxeGridEvents } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  sex: string
}

defineProps({
  modelValue: {
    type: String,
    default: ''
  }
})

const emit = defineEmits([
  'update:modelValue'
])

const showPopup = ref(false)

const mockList: RowVO[] = [
  { name: '张三1', role: '开发工程师', sex: '男' },
  { name: '李四2', role: '测试工程师', sex: '女' },
  { name: '王五3', role: '产品经理', sex: '男' },
  { name: '王五43', role: '设计师', sex: '女' },
  { name: '赵六512', role: '开发工程师', sex: '男' },
  { name: '张三61', role: '开发工程师', sex: '男' },
  { name: '王五71', role: '设计师', sex: '女' },
  { name: '李四58', role: '开发工程师', sex: '男' },
  { name: '张三77', role: '测试工程师', sex: '女' },
  { name: '赵六916', role: '开发工程师', sex: '男' },
  { name: '赵六28', role: '测试工程师', sex: '女' },
  { name: '张三121', role: '开发工程师', sex: '男' },
  { name: '李四834', role: '产品经理', sex: '女' },
  { name: '赵六316', role: '开发工程师', sex: '女' },
  { name: '张三97', role: '产品经理', sex: '男' },
  { name: '张三41', role: '开发工程师', sex: '女' },
  { name: '王五27', role: '产品经理', sex: '男' },
  { name: '李四3218', role: '产品经理', sex: '女' }
]

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  autoResize: true,
  loading: false,
  height: 300,
  rowConfig: {
    isHover: true
  },
  columns: [
    { field: 'name', title: '姓名' },
    { field: 'role', title: '岗位' },
    { field: 'sex', title: '性别' }
  ],
  data: mockList
})

const cellClickEvent: VxeGridEvents.CellClick<RowVO> = ({ row }) => {
  emit('update:modelValue', row.role)
  showPopup.value = false
}

const focusEvent = () => {
  nextTick(() => {
    showPopup.value = true
  })
}
</script>

<style lang="scss" scoped>
.role-select-pulldown {
  width: 100%;
}
.dropdown-table-body {
  width: 320px;
}
</style>
