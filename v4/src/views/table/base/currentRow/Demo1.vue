<template>
  <div>
    <p>
      <vxe-button @click="selectRowEvent">设置第二行选中</vxe-button>
      <vxe-button @click="clearSelectEvent">取消选中</vxe-button>
      <vxe-button @click="getCurrentEvent">获取高亮行</vxe-button>
    </p>

    <vxe-table
      ref="tableRef"
      border
      height="300"
      :row-config="{isCurrent: true, isHover: true}"
      :data="tableData"
      @current-row-change="currentRowChangeEvent"
    >
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址" show-overflow></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI, VxeTableInstance, VxeTableEvents } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  sex: string
  age: number
  content: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const tableData = ref<RowVO[]>([
  { name: '张三1', role: '开发工程师', sex: '男', age: 28, content: '上海市浦东新区' },
  { name: '李四2', role: '测试工程师', sex: '女', age: 41, content: '广州市天河区' },
  { name: '王五3', role: '产品经理', sex: '男', age: 32, content: '深圳市南山区' },
  { name: '赵六4', role: '设计师', sex: '女', age: 24, content: '深圳市南山区' }
])

const currentRowChangeEvent: VxeTableEvents.CurrentRowChange<RowVO> = ({ rowIndex }) => {
  console.log(`行选中事件 ${rowIndex}`)
}

const selectRowEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.setCurrentRow(tableData.value[1])
  }
}

const clearSelectEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.clearCurrentRow()
  }
}

const getCurrentEvent = () => {
  const $table = tableRef.value
  if ($table) {
    VxeUI.modal.alert(JSON.stringify($table.getCurrentRecord()))
  }
}
</script>
