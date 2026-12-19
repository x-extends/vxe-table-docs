<template>
  <div>
    <vxe-grid v-bind="gridOptions" @toolbar-button-click="toolbarButtonClickEvent">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name"></vxe-input>
      </template>
      <template #nickname_edit="{ row }">
        <vxe-input v-model="row.nickname"></vxe-input>
      </template>
      <template #role_edit="{ row }">
        <vxe-input v-model="row.role"></vxe-input>
      </template>
      <template #address_edit="{ row }">
        <vxe-input v-model="row.address"></vxe-input>
      </template>
    </vxe-grid>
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

// 模拟后台接口
const fetchApi = (currentPage: number, pageSize: number) => {
  return new Promise(resolve => {
    setTimeout(() => {
      const list = [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '深圳市南山区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' },
        { id: 10009, name: '张三9', nickname: 'T9', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' },
        { id: 100010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '男', age: 35, address: '广州市天河区' },
        { id: 100011, name: '王五11', nickname: 'T11', role: '测试工程师', sex: '女', age: 26, address: '上海市浦东新区' },
        { id: 100012, name: '赵六12', nickname: 'T12', role: '开发工程师', sex: '男', age: 34, address: '广州市天河区' },
        { id: 100013, name: '张三13', nickname: 'T13', role: '测试工程师', sex: '女', age: 22, address: '深圳市南山区' }
      ]
      resolve({
        page: {
          total: list.length
        },
        result: list.slice((currentPage - 1) * pageSize, currentPage * pageSize)
      })
    }, 100)
  })
}

// 模拟后台接口
const delApi = (removeRecords: RowVO[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: [],
        msg: `delete，${removeRecords.length}条`
      })
    }, 100)
  })
}

// 模拟后台接口
const saveApi = (insertRecords: RowVO[]) => {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        result: [],
        msg: `success, ${insertRecords.length}条`
      })
    }, 100)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      keepSource: true,
      height: 500,
      printConfig: {},
      importConfig: {},
      exportConfig: {},
      columnConfig: {
        resizable: true
      },
      pagerConfig: {
        enabled: true,
        pageSize: 15
      },
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      toolbarConfig: {
        buttons: [
          { name: '新增', code: 'myAdd', status: 'primary' },
          { name: '删除', code: 'myDel', status: 'error' },
          { name: '保存', code: 'mySave', status: 'success' }
        ],
        tools: [
          { code: 'zoom', icon: 'vxe-icon-fullscreen', circle: true },
          { code: 'custom', icon: 'vxe-icon-custom-column', circle: true },
          { code: 'import', icon: 'vxe-icon-cloud-upload', circle: true },
          { code: 'open_import', icon: 'vxe-icon-upload', circle: true },
          { code: 'export', icon: 'vxe-icon-cloud-download', circle: true },
          { code: 'open_export', icon: 'vxe-icon-download', circle: true },
          { code: 'open_print', icon: 'vxe-icon-print', circle: true },
          { code: 'refresh', icon: 'vxe-icon-repeat', circle: true }
        ]
      },
      proxyConfig: {
        response: {
          result: 'result',
          total: 'page.total'
        },
        ajax: {
          // 接收 Promise
          query: ({ page }) => {
            return fetchApi(page.currentPage, page.pageSize)
          },
          // body 对象： { removeRecords }
          delete: ({ body }) => {
            return delApi(body.removeRecords)
          },
          // body 对象： { insertRecords, updateRecords, removeRecords, pendingRecords }
          save: ({ body }) => {
            return saveApi(body.insertRecords)
          }
        }
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { autofocus: '.vxe-input--inner' }, slots: { edit: 'name_edit' } },
        { field: 'nickname', title: '昵称', editRender: {}, slots: { edit: 'nickname_edit' } },
        { field: 'role', title: '岗位', editRender: {}, slots: { edit: 'role_edit' } },
        { field: 'address', title: '地址', showOverflow: true, editRender: {}, slots: { edit: 'address_edit' } }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    toolbarButtonClickEvent (params) {
      console.log(params.code)
    }
  }
})
</script>
