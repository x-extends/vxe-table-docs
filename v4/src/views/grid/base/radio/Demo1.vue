<template>
  <div>
    <p>
      <vxe-button @click="setSelectRow(1)">设置第二行选中</vxe-button>
      <vxe-button @click="clearRadioRowEvent">取消选中</vxe-button>
      <vxe-button @click="getRadioEvent">获取选中</vxe-button>
    </p>

    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
      @cell-click="cellClickEvent"
      @radio-change="radioChangeEvent"
    >
      <template #radioHeader>
        <vxe-button mode="text" :disabled="!selectRow" @click="clearRadioRowEvent">取消</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps, VxeTableEvents, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()
const selectRow = ref<RowVO | null>()

const gridOptions = reactive<VxeWithRequired<VxeGridProps<RowVO>, 'data'>>({
  border: true,
  height: 300,
  radioConfig: {
    highlight: true
  },
  columns: [
    { type: 'radio', width: 60, slots: { header: 'radioHeader' } },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址', showOverflow: true }
  ],
  data: [
    { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
    { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
    { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
    { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
    { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
    { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
    { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
    { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
  ]
})

const cellClickEvent: VxeTableEvents.CellClick<RowVO> = () => {
  console.log('单元格点击事件')
}

const radioChangeEvent: VxeTableEvents.RadioChange<RowVO> = ({ row }) => {
  selectRow.value = row
  console.log('单选事件')
}

const setSelectRow = (index: number) => {
  const $grid = gridRef.value
  if ($grid) {
    $grid.setRadioRow(gridOptions.data[index])
  }
}

const clearRadioRowEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    selectRow.value = null
    $grid.clearRadioRow()
  }
}

const getRadioEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    const currRow = $grid.getRadioRecord()
    VxeUI.modal.alert(JSON.stringify(currRow))
  }
}
</script>
