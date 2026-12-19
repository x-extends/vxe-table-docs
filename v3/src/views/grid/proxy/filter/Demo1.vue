<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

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
  { id: 100022, name: '李四22', nickname: 'T22', role: '开发工程师', sex: '男', age: 44, address: '广州市天河区' },
  { id: 100019, name: '王五23', nickname: 'T23', role: '开发工程师', sex: '男', age: 39, address: '广州市天河区' },
  { id: 100020, name: '赵六24', nickname: 'T24', role: '测试工程师', sex: '女', age: 38, address: '广州市天河区' },
  { id: 100021, name: '张三25', nickname: 'T25', role: '测试工程师', sex: '男', age: 37, address: '上海市浦东新区' },
  { id: 100022, name: '李四26', nickname: 'T26', role: '开发工程师', sex: '男', age: 44, address: '广州市天河区' },
  { id: 100019, name: '王五27', nickname: 'T27', role: '开发工程师', sex: '男', age: 55, address: '广州市天河区' },
  { id: 100020, name: '赵六28', nickname: 'T28', role: '测试工程师', sex: '女', age: 51, address: '广州市天河区' },
  { id: 100021, name: '张三29', nickname: 'T29', role: '测试工程师', sex: '男', age: 48, address: '上海市浦东新区' }
]

// 模拟接口
const findPageList = (pageSize: number, currentPage: number, filterList: any[]) => {
  const filterItem = filterList[0]
  const filterRoles = filterItem ? filterItem.values : []
  console.log(`调用查询接口 pageSize=${pageSize} currentPage=${currentPage}`)
  if (filterItem) {
    console.log(`筛选参数 ${filterItem.field}=${filterItem.values}}`)
  }
  return new Promise<{
    result: RowVO[]
    page: {
      total: number
    }
  }>(resolve => {
    setTimeout(() => {
      const currList = filterRoles.length ? list.filter(item => filterRoles.includes(item.role)) : list
      resolve({
        result: currList.slice((currentPage - 1) * pageSize, currentPage * pageSize),
        page: {
          total: currList.length
        }
      })
    }, 300)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 500,
      toolbarConfig: {
        buttons: [
          { code: 'query', name: '点击查询（不重置条件）' },
          { code: 'reload', name: '点击刷新（重置条件）' }
        ],
        refresh: true
      },
      filterConfig: {
        remote: true
      },
      pagerConfig: {},
      proxyConfig: {
        // response: {
        //   result: 'result', // 配置响应结果列表字段
        //   total: 'page.total' // 配置响应结果总页数字段
        // },
        filter: true, // 启用筛选请求代理
        ajax: {
          query: ({ page, filters }) => {
            // 默认接收 Promise<{ result: [], page: { total: 100 } }>
            return findPageList(page.pageSize, page.currentPage, filters)
          }
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        {
          field: 'role',
          title: '岗位',
          filters: [
            { label: '开发工程师', value: '开发工程师' },
            { label: '测试工程师', value: '测试工程师' },
            { label: '产品经理', value: '产品经理' },
            { label: '设计师', value: '设计师' }
          ]
        },
        { field: 'address', title: '地址' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
