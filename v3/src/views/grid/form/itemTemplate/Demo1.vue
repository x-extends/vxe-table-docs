<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #nameItem="{ data }">
        <vxe-input v-model="data.name"></vxe-input>
      </template>

      <template #sexItem="{ data }">
        <vxe-input v-model="data.sex"></vxe-input>
      </template>

      <template #ageItem="{ data }">
        <vxe-input v-model="data.age"></vxe-input>
      </template>

      <template #actionItem>
        <vxe-button status="primary" @click="searchEvent">搜索</vxe-button>
        <vxe-button @click="resetEvent">重置</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps, VxeWithRequired } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: string
  name: string
  role: string
  sex: string
  num: string
  address: string
}

const defaultData = {
  id: '',
  name: '',
  role: '',
  sex: '',
  num: '',
  address: ''
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'formConfig'> = {
      showOverflow: true,
      border: true,
      height: 500,
      formConfig: {
        data: XEUtils.clone(defaultData, true),
        items: [
          { field: 'name', title: '姓名', span: 8, itemRender: {}, slots: { default: 'nameItem' } },
          { field: 'sex', title: '性别', span: 8, itemRender: {}, slots: { default: 'sexItem' } },
          { field: 'age', title: '年龄', span: 8, itemRender: {}, slots: { default: 'ageItem' } },
          { span: 24, align: 'center', itemRender: {}, slots: { default: 'actionItem' } }
        ]
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: '10001', name: '张三1', role: '开发工程师', sex: '男', num: '28', address: '上海市浦东新区' },
        { id: '10002', name: '李四2', role: '测试工程师', sex: '女', num: '22', address: '广州市天河区' },
        { id: '10003', name: '王五3', role: '产品经理', sex: '男', num: '32', address: '上海市浦东新区' },
        { id: '10004', name: '赵六4', role: '设计师', sex: '女', num: '24', address: '上海市浦东新区' },
        { id: '10005', name: '张三5', role: '开发工程师', sex: '男', num: '42', address: '广州市天河区' },
        { id: '10006', name: '李四6', role: '测试工程师', sex: '女', num: '39', address: '上海市浦东新区' },
        { id: '10007', name: '王五7', role: '开发工程师', sex: '男', num: '46', address: '上海市浦东新区' },
        { id: '10008', name: '赵六8', role: '产品经理', sex: '女', num: '49', address: '广州市天河区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    async searchEvent () {
      console.log('search grid form', this.gridOptions.formConfig.data)
    },
    resetEvent  () {
      this.gridOptions.formConfig.data = XEUtils.clone(defaultData, true)
      console.log('reset grid form')
    }
  }
})
</script>
