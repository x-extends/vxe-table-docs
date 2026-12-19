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
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions1: VxeGridProps<RowVO> = {
      border: true,
      height: 240,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossTableDrag: true // 允许跨表
      },
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位', dragSort: true },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '王五11', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '赵六12', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '张三13', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '李四14', role: '测试工程师', sex: '女', age: 48, address: '广州市天河区' },
        { id: 10005, name: '王五15', role: '产品经理', sex: '男', age: 38, address: '上海市浦东新区' },
        { id: 10006, name: '赵六16', role: '开发工程师', sex: '男', age: 42, address: '广州市天河区' }
      ]
    }

    const gridOptions2: VxeGridProps<RowVO> = {
      border: true,
      height: 240,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossTableDrag: true // 允许跨表
      },
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位', dragSort: true },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 20001, name: '张三21', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 20002, name: '李四22', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 20003, name: '王五23', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 20004, name: '赵六24', role: '测试工程师', sex: '女', age: 48, address: '广州市天河区' },
        { id: 20005, name: '张三25', role: '产品经理', sex: '男', age: 38, address: '上海市浦东新区' },
        { id: 20006, name: '李四26', role: '开发工程师', sex: '男', age: 42, address: '广州市天河区' }
      ]
    }

    const gridOptions3: VxeGridProps<RowVO> = {
      border: true,
      height: 240,
      rowConfig: {
        drag: true,
        keyField: 'id'
      },
      rowDragConfig: {
        isCrossTableDrag: true // 允许跨表
      },
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位', dragSort: true },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 30001, name: '王五31', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 30002, name: '赵六32', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 30003, name: '张三33', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 30004, name: '李四34', role: '测试工程师', sex: '女', age: 48, address: '广州市天河区' },
        { id: 30005, name: '王五35', role: '产品经理', sex: '男', age: 38, address: '上海市浦东新区' },
        { id: 30006, name: '赵六36', role: '开发工程师', sex: '男', age: 42, address: '广州市天河区' }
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
