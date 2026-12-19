<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  date: string
  address: string
  startDate: string
  endDate: string
}

const list: RowVO[] = [
  { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, date: '', address: '深圳市南山区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, date: '', address: '深圳市南山区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, date: '', address: '深圳市南山区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 10009, name: '张三9', nickname: 'T9', role: '开发工程师', sex: '男', age: 35, date: '', address: '深圳市南山区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '男', age: 35, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100011, name: '王五11', nickname: 'T11', role: '开发工程师', sex: '男', age: 49, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100012, name: '赵六12', nickname: 'T12', role: '开发工程师', sex: '女', age: 45, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100013, name: '张三13', nickname: 'T13', role: '测试工程师', sex: '女', age: 35, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100014, name: '李四14', nickname: 'T14', role: '测试工程师', sex: '男', age: 29, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100015, name: '王五15', nickname: 'T15', role: '开发工程师', sex: '男', age: 39, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100016, name: '赵六16', nickname: 'T16', role: '测试工程师', sex: '女', age: 35, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100017, name: '张三17', nickname: 'T17', role: '测试工程师', sex: '男', age: 39, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100018, name: '李四18', nickname: 'T18', role: '开发工程师', sex: '男', age: 44, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100019, name: '王五19', nickname: 'T19', role: '开发工程师', sex: '男', age: 39, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100020, name: '赵六20', nickname: 'T20', role: '测试工程师', sex: '女', age: 35, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100021, name: '张三21', nickname: 'T21', role: '测试工程师', sex: '男', age: 39, date: '', address: '上海市浦东新区', startDate: '2025-01-01', endDate: '2025-02-10' },
  { id: 100022, name: '李四22', nickname: 'T22', role: '开发工程师', sex: '男', age: 44, date: '', address: '广州市天河区', startDate: '2025-01-01', endDate: '2025-02-10' }
]

// 模拟接口
const findPageList = (pageSize: number, currentPage: number, queryObj: any) => {
  console.log(`调用查询接口 pageSize=${pageSize} currentPage=${currentPage}`, queryObj)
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
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'formConfig'> = {
      border: true,
      height: 500,
      pagerConfig: {},
      formConfig: {
        items: [
          { field: 'name', title: '姓名', span: 8, itemRender: { name: 'VxeInput' } },
          {
            field: 'sex',
            title: '性别',
            span: 8,
            itemRender: {
              name: 'VxeSelect',
              options: [
                { label: '女', value: '女' },
                { label: '男', value: '男' }
              ],
              changeToSubmit: true
            }
          },
          { field: 'date', title: '日期', span: 8, itemRender: { name: 'VxeDatePicker', changeToSubmit: true } },
          { field: '_startAndEnd', title: '日期范围', span: 16, itemRender: { name: 'VxeDateRangePicker', changeToSubmit: true, startField: 'startDate', endField: 'endDate' } },
          {
            span: 24,
            align: 'center',
            itemRender: {
              name: 'VxeButtonGroup',
              options: [
                { type: 'submit', content: '搜索', status: 'primary' },
                { type: 'reset', content: '重置' }
              ]
            }
          }
        ]
      },
      proxyConfig: {
        // 启用表单代理
        form: true,
        formOptions: {
          // 代理表单提交模式
          submitMode: 'query',
          // 代理表单的重置方式
          resetMode: 'reset_form'
        },
        ajax: {
          query: ({ page, form }) => {
            return findPageList(page.pageSize, page.currentPage, form)
          }
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'role', title: '岗位', sortable: true },
        { field: 'sex', title: '性别', sortable: true },
        { field: 'date', title: '日期' },
        { field: 'address', title: '地址' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
