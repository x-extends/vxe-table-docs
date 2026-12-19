<template>
  <div>
    <vxe-button @click="changeHomePageEvent">首页</vxe-button>
    <vxe-button @click="changeEndPageEvent">末页</vxe-button>
    <vxe-button @click="changeCurrPage($event, 1)">切换页数1</vxe-button>
    <vxe-button @click="changeCurrPage($event, 2)">切换页数2</vxe-button>
    <vxe-button @click="changePageSize($event, 10)">切换大小10</vxe-button>
    <vxe-button @click="changePageSize($event, 20)">切换大小20</vxe-button>
    <vxe-button @click="reloadEvent">重新加载</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps } from 'vxe-table'
import { VxeButtonDefines } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

const list = [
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

// 模拟接口
const findPageList = (pageSize: number, currentPage: number) => {
  console.log(`调用查询接口 pageSize=${pageSize} currentPage=${currentPage}`)
  return new Promise<{
    result: RowVO[]
    page: {
      total: number
    }
  }>(resolve => {
    setTimeout(() => {
      resolve({
        result: list.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        page: {
          total: list.length
        }
      })
    }, 100)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 300,
      pagerConfig: {},
      proxyConfig: {
        // showLoading: false, // 关闭加载中
        seq: true, // 启用自动序号
        // response: {
        //   result: 'result', // 配置响应结果列表字段
        //   total: 'page.total' // 配置响应结果总页数字段
        // },
        ajax: {
          query: ({ page }) => {
            // 默认接收 Promise<{ result: [], page: { total: 100 } }>
            return findPageList(page.pageSize, page.currentPage)
          }
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址', showOverflow: true }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    changeHomePageEvent (params) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.homePageByEvent(params.$event)
      }
    },
    changeEndPageEvent (params) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.endPageByEvent(params.$event)
      }
    },
    changeCurrPage (params: VxeButtonDefines.ClickEventParams, num: number) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setCurrentPageByEvent(params.$event, num)
      }
    },
    changePageSize (params: VxeButtonDefines.ClickEventParams, num: number) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setPageSizeByEvent(params.$event, num)
      }
    },
    reloadEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.commitProxy('reload')
      }
    }
  }
})
</script>
