<template>
  <div>
    <vxe-grid v-bind="gridOptions" @page-change="pageChangeEvent">
      <template #pagerHome>
        <span style="background: #f7b6b6;" @click="pagerConfig.currentPage = 1">首页</span>
      </template>
      <template #pagerPrevJump>
        <span style="background: #8989d7;" @click="pagerConfig.currentPage -= 3">向上跳页</span>
      </template>
      <template #pagerPrevPage>
        <span style="background: #f785ef;" @click="pagerConfig.currentPage--">上一页</span>
      </template>
      <template #pagerNumber="{ numList }">
        <span>
          <span v-for="(num, i) in numList" :key="i" @click="pagerConfig.currentPage = num">{{ num }}，</span>
        </span>
      </template>
      <template #pagerNextPage>
        <span style="background: #c0f9dc;" @click="pagerConfig.currentPage++">下一页</span>
      </template>
      <template #pagerNextJump>
        <span style="background: #48f146;" @click="pagerConfig.currentPage += 3">向下跳页</span>
      </template>
      <template #pagerEnd="{ pageCount }">
        <span style="background: #f9f192;" @click="pagerConfig.currentPage = pageCount">末页</span>
      </template>
      <template #pagerSizes="{ options }">
        <span style="background: #cff395;">选择页大小 <vxe-select v-model="pagerConfig.pageSize" :options="options" transfer></vxe-select></span>
      </template>
      <template #pagerFullJump>
        <span style="background: #dbd7d7;">跳页<vxe-number-input v-model="pagerConfig.currentPage" type="integer"></vxe-number-input></span>
      </template>
      <template #pagerPageCount="{ pageCount }">
        <span style="background: #f3b27a;">总页数 {{ pageCount }}</span>
      </template>
      <template #pagerTotal="{ total }">
        <span style="background: #f95e5e;">总条数 {{ total }}</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridPropTypes, VxeWithRequired } from 'vxe-table'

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
    const pagerConfig: VxeWithRequired<VxeGridPropTypes.PagerConfig, 'currentPage' | 'pageSize'> = {
      total: 0,
      currentPage: 1,
      pageSize: 10,
      layouts: ['Home', 'PrevJump', 'PrevPage', 'Number', 'NextPage', 'NextJump', 'End', 'Sizes', 'FullJump', 'PageCount', 'Total'],
      slots: {
        home: 'pagerHome',
        prevJump: 'pagerPrevJump',
        prevPage: 'pagerPrevPage',
        number: 'pagerNumber',
        nextPage: 'pagerNextPage',
        nextJump: 'pagerNextJump',
        end: 'pagerEnd',
        sizes: 'pagerSizes',
        fullJump: 'pagerFullJump',
        pageCount: 'pagerPageCount',
        total: 'pagerTotal'
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      showOverflow: true,
      loading: false,
      border: true,
      height: 500,
      pagerConfig,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'time', title: '时间' },
        { field: 'address', title: '地址' }
      ],
      data: []
    }

    return {
      gridOptions,
      pagerConfig
    }
  },
  methods: {
    // 前端分页
    handlePageData () {
      this.gridOptions.loading = true
      setTimeout(() => {
        const { pageSize, currentPage } = this.pagerConfig
        this.pagerConfig.total = allList.length
        this.gridOptions.data = allList.slice((currentPage - 1) * pageSize, currentPage * pageSize)
        this.gridOptions.loading = false
      }, 100)
    },
    pageChangeEvent ({ pageSize, currentPage }) {
      this.pagerConfig.currentPage = currentPage
      this.pagerConfig.pageSize = pageSize
      this.handlePageData()
    }
  },
  created () {
    this.handlePageData()
  }
})
</script>
