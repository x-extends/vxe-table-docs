<template>
  <div>
    <vxe-button status="success" @click="getSelectEvent">获取已选</vxe-button>
    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
      @page-change="handlePageChange"
      @init-rendered="handleInitRendered"
    ></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-table'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const allList = [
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

export default Vue.extend({
  data () {
    const pagerVO = {
      total: 0,
      currentPage: 1,
      pageSize: 10
    }

    const gridOptions: VxeGridProps<RowVO> = {
      showOverflow: true,
      border: true,
      loading: false,
      height: 500,
      rowConfig: {
        keyField: 'id'
      },
      checkboxConfig: {
        reserve: true
      },
      pagerConfig: pagerVO,
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名', minWidth: 160 },
        { field: 'email', title: '邮箱', minWidth: 160 },
        { field: 'nickname', title: '昵称', minWidth: 160 },
        { field: 'age', title: '年龄', width: 100 },
        { field: 'role', title: '岗位', minWidth: 160 },
        { field: 'amount', title: '金额', width: 140 },
        { field: 'updateDate', title: 'Update Date', visible: false },
        { field: 'createDate', title: 'Create Date', visible: false }
      ],
      data: []
    }

    return {
      pagerVO,
      gridOptions
    }
  },
  mounted () {
    this.handlePageData()
  },
  methods: {
    // 模拟前端分页
    handlePageData () {
      this.gridOptions.loading = true
      setTimeout(() => {
        const { pageSize, currentPage } = this.pagerVO
        this.pagerVO.total = allList.length
        this.gridOptions.data = allList.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        this.gridOptions.loading = false
      }, 100)
    },
    handlePageChange ({ pageSize, currentPage }: { pageSize: number, currentPage: number }) {
      this.pagerVO.currentPage = currentPage
      this.pagerVO.pageSize = pageSize
      this.handlePageData()
    },
    handleInitRendered () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setCheckboxRowByKey([10006, 100016, 100021], true)
      }
    },
    getSelectEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const selectRecords = $grid.getCheckboxRecords()
        const selectReserveRecords = $grid.getCheckboxReserveRecords()
        console.log(selectRecords)
        console.log(selectReserveRecords)
        VxeUI.modal.message({
          content: `总共勾选： ${selectRecords.length + selectReserveRecords.length} 条，当前页勾选：${selectRecords.length} 条，已保留勾选：${selectReserveRecords.length} 条`,
          status: 'success'
        })
      }
    }
  }
})
</script>
