<template>
  <div>
    <vxe-button status="success" @click="getUpdateEvent">获取已修改数据</vxe-button>
    <vxe-button status="success" @click="getUpdateCellEvent">获取已修改单元格</vxe-button>
    <vxe-button status="success" @click="saveAllRowEvent">全部保存</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="updateRow1(row)">修改1</vxe-button>
        <vxe-button mode="text" status="primary" @click="updateRow2(row)">修改2</vxe-button>
        <vxe-button mode="text" status="success" @click="saveRow(row)">保存</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeUI, VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridRef = ref<VxeGridInstance<RowVO>>()

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  loading: false,
  showOverflow: true,
  keepSource: true,
  height: 400,
  rowConfig: {
    keyField: 'id'
  },
  editConfig: {
    trigger: 'click',
    mode: 'cell',
    showStatus: true
  },
  editDirtyConfig: {
    includeFields: [
      'name'
    ]
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名', editRender: { name: 'input' } },
    { field: 'sex', title: '性别', editRender: { name: 'input' } },
    { field: 'age', title: '年龄', editRender: { name: 'input' } },
    { field: 'action', title: '操作', width: 200, slots: { default: 'action' } }
  ],
  data: []
})

const loadList = () => {
  // 模拟后端接口
  gridOptions.loading = true
  setTimeout(() => {
    gridOptions.data = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
    ]
    gridOptions.loading = false
  }, 200)
}

const updateRow1 = (row: RowVO) => {
  row.name = `Name_${new Date().getTime()}`
}

const updateRow2 = (row: RowVO) => {
  row.age++
}

const saveRow = (row: RowVO) => {
  const $grid = gridRef.value
  if ($grid) {
    if ($grid.isUpdateByRow(row)) {
      console.log('保存数据', [row])
      $grid.reloadRow(row, {})
      VxeUI.modal.message({
        content: '保存成功',
        status: 'success'
      })
    } else {
      VxeUI.modal.message({
        content: '数据未改动',
        status: 'warning'
      })
    }
  }
}

const saveAllRowEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    const updateRecords = $grid.getUpdateRecords()
    if (updateRecords.length > 0) {
      console.log('保存数据', updateRecords)
      loadList()
      VxeUI.modal.message({
        content: '保存成功',
        status: 'success'
      })
    } else {
      VxeUI.modal.message({
        content: '数据未改动',
        status: 'warning'
      })
    }
  }
}

const getUpdateEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    const updateRecords = $grid.getUpdateRecords()
    VxeUI.modal.alert(`修改：${updateRecords.length} 行`)
    console.log(updateRecords)
  }
}

const getUpdateCellEvent = () => {
  const $grid = gridRef.value
  if ($grid) {
    const updateCells = $grid.getUpdateCells()
    VxeUI.modal.alert(`修改：${updateCells.length} 单元格`)
    console.log(updateCells)
  }
}

loadList()
</script>
