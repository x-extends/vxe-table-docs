<template>
  <div>
    <vxe-button status="success" @click="resultEvent1">获取数据1</vxe-button>
    <vxe-button status="success" @click="resultEvent2">获取数据2</vxe-button>
    <div class="my-table-transfer">
      <div class="my-table-transfer-left">
        <vxe-grid ref="gridRef1" v-bind="gridOptions1"></vxe-grid>
      </div>
      <div class="my-table-transfer-handle">
        <vxe-button-group vertical>
          <vxe-button status="primary" icon="vxe-icon-arrow-double-right" style="width: 100%;" @click="addEvent"></vxe-button>
          <vxe-button status="error" icon="vxe-icon-arrow-double-left" style="width: 100%;" @click="delEvent"></vxe-button>
        </vxe-button-group>
      </div>
      <div class="my-table-transfer-right">
        <vxe-grid ref="gridRef2" v-bind="gridOptions2"></vxe-grid>
      </div>
    </div>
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
  nickname: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions1: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: '100%',
      rowConfig: {
        keyField: 'id',
        drag: true
      },
      rowDragConfig: {
        isCrossDrag: true,
        isCrossTableDrag: true
      },
      columns: [
        { type: 'checkbox', width: 70 },
        { field: 'name', title: '姓名', dragSort: true },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '深圳市南山区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '深圳市南山区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', nickname: 'T9', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' },
        { id: 100010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '男', age: 35, address: '广州市天河区' },
        { id: 100011, name: '王五11', nickname: 'T11', role: '开发工程师', sex: '男', age: 49, address: '广州市天河区' },
        { id: 100012, name: '赵六12', nickname: 'T12', role: '开发工程师', sex: '女', age: 45, address: '上海市浦东新区' },
        { id: 100013, name: '张三13', nickname: 'T13', role: '测试工程师', sex: '女', age: 35, address: '广州市天河区' },
        { id: 100014, name: '李四14', nickname: 'T14', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 100015, name: '王五15', nickname: 'T15', role: '开发工程师', sex: '男', age: 39, address: '广州市天河区' },
        { id: 100016, name: '赵六16', nickname: 'T16', role: '测试工程师', sex: '女', age: 35, address: '广州市天河区' },
        { id: 100017, name: '张三17', nickname: 'T17', role: '测试工程师', sex: '男', age: 39, address: '上海市浦东新区' },
        { id: 100018, name: '李四18', nickname: 'T18', role: '开发工程师', sex: '男', age: 44, address: '广州市天河区' },
        { id: 100019, name: '王五19', nickname: 'T19', role: '开发工程师', sex: '男', age: 39, address: '广州市天河区' },
        { id: 100020, name: '赵六20', nickname: 'T20', role: '测试工程师', sex: '女', age: 35, address: '广州市天河区' },
        { id: 100021, name: '张三21', nickname: 'T21', role: '测试工程师', sex: '男', age: 39, address: '上海市浦东新区' },
        { id: 100022, name: '李四22', nickname: 'T22', role: '开发工程师', sex: '男', age: 44, address: '广州市天河区' }
      ]
    }

    const gridOptions2: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: '100%',
      rowConfig: {
        keyField: 'id',
        drag: true
      },
      rowDragConfig: {
        isCrossDrag: true,
        isCrossTableDrag: true
      },
      columns: [
        { type: 'checkbox', width: 70 },
        { field: 'name', title: '姓名', dragSort: true },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: []
    }

    return {
      gridOptions1,
      gridOptions2
    }
  },
  methods: {
    addEvent () {
      const $grid1 = this.$refs.gridRef1 as VxeGridInstance
      const $grid2 = this.$refs.gridRef2 as VxeGridInstance
      if ($grid1 && $grid2) {
        const selectRecords = $grid1.getCheckboxRecords()
        if (selectRecords.length) {
          $grid1.clearCheckboxRow()
          $grid1.remove(selectRecords)
          $grid2.insertAt(selectRecords, -1)
        } else {
          VxeUI.modal.message({
            content: '请勾选左侧数据',
            status: 'warning'
          })
        }
      }
    },
    delEvent () {
      const $grid1 = this.$refs.gridRef1 as VxeGridInstance
      const $grid2 = this.$refs.gridRef2 as VxeGridInstance
      if ($grid1 && $grid2) {
        const selectRecords = $grid2.getCheckboxRecords()
        if (selectRecords.length) {
          $grid2.clearCheckboxRow()
          $grid2.remove(selectRecords)
          $grid1.insertAt(selectRecords, -1)
        } else {
          VxeUI.modal.message({
            content: '请勾选右侧数据',
            status: 'warning'
          })
        }
      }
    },
    resultEvent1 () {
      const $grid1 = this.$refs.gridRef1 as VxeGridInstance
      if ($grid1) {
        const { insertRecords, removeRecords } = $grid1.getRecordset()
        const tableData = $grid1.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    },
    resultEvent2 () {
      const $grid2 = this.$refs.gridRef2 as VxeGridInstance
      if ($grid2) {
        const { insertRecords, removeRecords } = $grid2.getRecordset()
        const tableData = $grid2.getFullData()
        VxeUI.modal.message({
          content: `新增：${insertRecords.length} 删除：${removeRecords.length} 现有：${tableData.length}`,
          status: 'success'
        })
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.my-table-transfer {
  display: flex;
  height: 400px;
  overflow: hidden;
}
.my-table-transfer-handle {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-shrink: 0;
  width: 40px;
}
.my-table-transfer-left,
.my-table-transfer-right {
  width: 50%;
  overflow: hidden;
}
</style>
