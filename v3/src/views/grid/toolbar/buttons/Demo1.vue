<template>
  <div>
    <vxe-grid v-bind="gridOptions" @toolbar-button-click="toolbarButtonClickEvent"></vxe-grid>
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

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 400,
      toolbarConfig: {
        buttons: [
          { name: '新增', code: 'myAdd', icon: 'vxe-icon-add', status: 'primary' },
          { name: '删除', code: 'myDel', status: 'error' },
          { name: '保存', code: 'mySave', status: 'success' },
          { name: '按钮禁用', code: 'myBtn1', status: 'primary', disabled: true },
          { name: '按钮加载中', code: 'myBtn2', status: 'primary', loading: true },
          {
            name: '下拉按钮1',
            code: 'myDropBtn1',
            status: 'primary',
            dropdowns: [
              { name: '通过', code: 'myDropBtn11', status: 'success', mode: 'text' },
              { name: '驳回', code: 'myDropBtn12', status: 'error', mode: 'text' }
            ]
          },
          {
            name: '点击下拉按钮2',
            code: 'myDropBtn2',
            status: 'primary',
            trigger: 'click',
            dropdowns: [
              { name: '通过', code: 'myDropBtn21', status: 'success' },
              { name: '驳回', code: 'myDropBtn22', status: 'error' }
            ]
          }
        ]
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '深圳市南山区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '深圳市南山区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' }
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
