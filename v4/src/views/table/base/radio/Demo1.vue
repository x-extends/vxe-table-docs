<template>
  <div>
    <p>
      <vxe-button @click="setSelectRow(1)">设置第二行选中</vxe-button>
      <vxe-button @click="clearRadioRowEvent">取消选中</vxe-button>
      <vxe-button @click="getRadioEvent">获取选中</vxe-button>
    </p>

    <vxe-table
      ref="tableRef"
      border
      height="300"
      :data="tableData"
      :radio-config="{highlight: true}"
      @cell-click="cellClickEvent"
      @radio-change="radioChangeEvent"
    >
      <vxe-column type="radio" width="60">
        <template #header>
          <vxe-button mode="text" :disabled="!selectRow" @click="clearRadioRowEvent">取消</vxe-button>
        </template>
      </vxe-column>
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
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const selectRow = ref<RowVO | null>(null)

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

const tableRef = ref<VxeTableInstance<RowVO>>()

const cellClickEvent: VxeTableEvents.CellClick<RowVO> = () => {
  console.log('单元格点击事件')
}

const radioChangeEvent: VxeTableEvents.RadioChange<RowVO> = ({ row }) => {
  selectRow.value = row
  console.log('单选事件')
}

const setSelectRow = (index: number) => {
  const $table = tableRef.value
  if ($table) {
    $table.setRadioRow(tableData.value[index])
  }
}

const clearRadioRowEvent = () => {
  const $table = tableRef.value
  if ($table) {
    selectRow.value = null
    $table.clearRadioRow()
  }
}

const getRadioEvent = () => {
  const $table = tableRef.value
  if ($table) {
    const currRow = $table.getRadioRecord()
    VxeUI.modal.alert(JSON.stringify(currRow))
  }
}
</script>
