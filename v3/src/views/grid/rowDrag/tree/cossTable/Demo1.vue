<template>
  <div>
    <vxe-button status="success" @click="resultEvent1">获取数据1</vxe-button>
    <vxe-grid ref="gridRef1" v-bind="gridOptions1"></vxe-grid>

    <vxe-button status="success" @click="resultEvent2">获取数据2</vxe-button>
    <vxe-grid ref="gridRef2" v-bind="gridOptions2"></vxe-grid>

    <vxe-button status="success" @click="resultEvent3">获取数据3</vxe-button>
    <vxe-grid ref="gridRef3" v-bind="gridOptions3"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
}

export default Vue.extend({
  data () {
    const gridOptions1: VxeGridProps<RowVO> = {
      border: true,
      height: 300,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossDrag: true, // 允许跨级
        isCrossTableDrag: true // 允许跨表
      },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, treeNode: true, dragSort: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 110000, parentId: null, name: '张三101', type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 110050, parentId: null, name: '李四102', type: 'mp4', size: 0, date: '2021-04-01' },
        { id: 124300, parentId: 110050, name: '王五103', type: 'avi', size: 1024, date: '2020-03-01' },
        { id: 120045, parentId: 124300, name: '赵六104', type: 'html', size: 600, date: '2021-04-01' },
        { id: 110053, parentId: 124300, name: '张三105', type: 'avi', size: 0, date: '2021-04-01' },
        { id: 124330, parentId: 110053, name: '李四106', type: 'txt', size: 25, date: '2021-10-01' },
        { id: 121011, parentId: 110053, name: '王五107', type: 'pdf', size: 512, date: '2020-01-01' },
        { id: 122200, parentId: 110053, name: '赵六108', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 123666, parentId: null, name: '张三109', type: 'xlsx', size: 2048, date: '2020-11-01' },
        { id: 123677, parentId: 123666, name: '李四110', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 123671, parentId: 123677, name: '王五111', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 123672, parentId: 123677, name: '赵六112', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 123688, parentId: 123666, name: '张三113', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 123681, parentId: 123688, name: '李四114', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 123682, parentId: 123688, name: '王五115', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 124555, parentId: null, name: '赵六116', type: 'avi', size: 224, date: '2020-10-01' },
        { id: 124566, parentId: 124555, name: '张三117', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 124577, parentId: 124555, name: '李四118', type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    const gridOptions2: VxeGridProps<RowVO> = {
      border: true,
      height: 300,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossDrag: true, // 允许跨级
        isCrossTableDrag: true // 允许跨表
      },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, treeNode: true, dragSort: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 210000, parentId: null, name: '张三201', type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 210050, parentId: null, name: '李四202', type: 'mp4', size: 0, date: '2021-04-01' },
        { id: 224300, parentId: 210050, name: '王五203', type: 'avi', size: 1024, date: '2020-03-01' },
        { id: 220045, parentId: 224300, name: '赵六204', type: 'html', size: 600, date: '2021-04-01' },
        { id: 210053, parentId: 224300, name: '张三205', type: 'avi', size: 0, date: '2021-04-01' },
        { id: 224330, parentId: 210053, name: '李四206', type: 'txt', size: 25, date: '2021-10-01' },
        { id: 221011, parentId: 210053, name: '王五207', type: 'pdf', size: 512, date: '2020-01-01' },
        { id: 222200, parentId: 210053, name: '赵六208', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 223666, parentId: null, name: '张三209', type: 'xlsx', size: 2048, date: '2020-11-01' },
        { id: 223677, parentId: 223666, name: '李四210', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 223671, parentId: 223677, name: '王五211', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 223672, parentId: 223677, name: '赵六212', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 223688, parentId: 223666, name: '张三213', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 223681, parentId: 223688, name: '李四214', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 223682, parentId: 223688, name: '王五215', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 224555, parentId: null, name: '赵六216', type: 'avi', size: 224, date: '2020-10-01' },
        { id: 224566, parentId: 224555, name: '张三217', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 224577, parentId: 224555, name: '李四218', type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    const gridOptions3: VxeGridProps<RowVO> = {
      border: true,
      height: 300,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossDrag: true, // 允许跨级
        isCrossTableDrag: true // 允许跨表
      },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, treeNode: true, dragSort: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 310000, parentId: null, name: '张三301', type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 310050, parentId: null, name: '李四302', type: 'mp4', size: 0, date: '2021-04-01' },
        { id: 324300, parentId: 310050, name: '王五303', type: 'avi', size: 1024, date: '2020-03-01' },
        { id: 320045, parentId: 324300, name: '赵六304', type: 'html', size: 600, date: '2021-04-01' },
        { id: 310053, parentId: 324300, name: '张三305', type: 'avi', size: 0, date: '2021-04-01' },
        { id: 324330, parentId: 310053, name: '李四306', type: 'txt', size: 25, date: '2021-10-01' },
        { id: 321011, parentId: 310053, name: '王五307', type: 'pdf', size: 512, date: '2020-01-01' },
        { id: 322200, parentId: 310053, name: '赵六308', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 323666, parentId: null, name: '张三309', type: 'xlsx', size: 2048, date: '2020-11-01' },
        { id: 323677, parentId: 323666, name: '李四310', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 323671, parentId: 323677, name: '王五311', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 323672, parentId: 323677, name: '赵六312', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 323688, parentId: 323666, name: '张三313', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 323681, parentId: 323688, name: '李四314', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 323682, parentId: 323688, name: '王五315', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 324555, parentId: null, name: '赵六316', type: 'avi', size: 224, date: '2020-10-01' },
        { id: 324566, parentId: 324555, name: '张三317', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 324577, parentId: 234555, name: '李四318', type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    return {
      gridOptions1,
      gridOptions2,
      gridOptions3
    }
  },
  methods: {
    resultEvent1 () {
      const $grid = this.$refs.gridRef1 as VxeGridInstance<RowVO>
      if ($grid) {
        const { insertRecords, removeRecords } = $grid.getRecordset()
        const tableData = $grid.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    },
    resultEvent2 () {
      const $grid = this.$refs.gridRef2 as VxeGridInstance<RowVO>
      if ($grid) {
        const { insertRecords, removeRecords } = $grid.getRecordset()
        const tableData = $grid.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    },
    resultEvent3 () {
      const $grid = this.$refs.gridRef3 as VxeGridInstance<RowVO>
      if ($grid) {
        const { insertRecords, removeRecords } = $grid.getRecordset()
        const tableData = $grid.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    }
  }
})
</script>
