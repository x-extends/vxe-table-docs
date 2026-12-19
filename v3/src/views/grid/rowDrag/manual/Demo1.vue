<template>
  <div>
    <vxe-button status="primary" @click="modeRow(gridOptions.data[0], gridOptions.data[2])">张三1 移动到 王五3</vxe-button>
    <vxe-button status="primary" @click="modeRow(gridOptions.data[1], gridOptions.data[5])">李四2 移动到 李四6</vxe-button>
    <vxe-button status="success" @click="resultEvent">获取数据</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row, rowIndex }">
        <vxe-button mode="text" status="primary" :disabled="rowIndex <= 0" @click="modePrevRow(row)">上移</vxe-button>
        <vxe-button mode="text" status="primary" :disabled="rowIndex >= gridOptions.data.length - 1" @click="modeNextRow(row)">下移</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      rowConfig: {
        drag: true
      },
      rowDragConfig: {
        showIcon: false
      },
      columnConfig: {
        resizable: true
      },
      columns: [
        { type: 'seq', width: 80 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' },
        { field: 'action', title: '操作', slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '广州市天河区' },
        { id: 10005, name: '张三5', role: '产品经理', sex: '男', age: 42, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '测试工程师', sex: '女', age: 39, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    modeNextRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.moveRowTo(row, 1)
      }
    },
    modePrevRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.moveRowTo(row, -1)
      }
    },
    modeRow (row: RowVO, targetRow: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.moveRowTo(row, targetRow)
      }
    },
    resultEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const tableData = $grid.getFullData()
        console.log(tableData)
      }
    }
  }
})
</script>
