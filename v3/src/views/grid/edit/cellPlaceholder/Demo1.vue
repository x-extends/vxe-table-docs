<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text"></vxe-input>
      </template>
      <template #nickname_edit="{ row }">
        <vxe-input v-model="row.nickname" type="text" placeholder="请输入昵称"></vxe-input>
      </template>
      <template #sex_default="{ row }">
        <span>{{ formatSex(row.sex) }}</span>
      </template>
      <template #sex_edit="{ row }">
        <vxe-select v-model="row.sex" transfer>
          <vxe-option v-for="item in sexOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>
      </template>
      <template #sex2_default="{ row }">
        <span>{{ formatMultiSex(row.sex2) }}</span>
      </template>
      <template #sex2_edit="{ row }">
        <vxe-select v-model="row.sex2" placeholder="请选择" multiple transfer>
          <vxe-option v-for="item in sexOptions" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>
      </template>
      <template #num1_edit="{ row }">
        <vxe-number-input v-model="row.num1" type="float" :digits="2" placeholder="请输入数值"></vxe-number-input>
      </template>
      <template #date12_edit="{ row }">
        <vxe-date-picker v-model="row.date12" type="date" placeholder="请选择日期" transfer></vxe-date-picker>
      </template>
      <template #date13_edit="{ row }">
        <vxe-input v-model="row.date13" type="week" placeholder="请选择日期" transfer></vxe-input>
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
  sex2: string[]
  age: number
  num1: number
  address: string
  date12: string
  date13: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      columnConfig: { resizable: true },
      editConfig: { trigger: 'click', mode: 'cell' },
      columns: [
        { type: 'seq', width: 60 },
        { field: 'name', title: '姓名', editRender: { autofocus: '.vxe-input--inner', placeholder: '请点击输入...' }, slots: { edit: 'name_edit' } },
        { field: 'nickname', title: '岗位', editRender: { placeholder: '请输入昵称' }, slots: { edit: 'nickname_edit' } },
        { field: 'sex', title: '性别', editRender: { placeholder: '请选择' }, slots: { default: 'sex_default', edit: 'sex_edit' } },
        { field: 'sex2', title: '多选下拉', editRender: { placeholder: '请选择' }, slots: { default: 'sex2_default', edit: 'sex2_edit' } },
        { field: 'num1', title: 'Amount', editRender: { placeholder: '请输入数值' }, slots: { edit: 'num1_edit' } },
        { field: 'date12', title: '日期', editRender: { placeholder: '请选择日期' }, slots: { edit: 'date12_edit' } },
        { field: 'date13', title: 'Week', editRender: {}, slots: { edit: 'date13_edit' } }
      ],
      data: [
        { id: 10001, name: '', nickname: 'T1', role: '开发工程师', sex: '', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 44, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20' },
        { id: 10003, name: '', nickname: 'T3', role: '', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '深圳市南山区', date12: '2020-09-10', date13: '' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '', sex: '', sex2: [], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04' },
        { id: 10005, name: '张三5', nickname: '', role: '开发工程师', sex: '0', sex2: ['1', '0'], num1: 20, age: 30, address: '深圳市南山区', date12: '2020-09-20', date13: '' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '', sex2: ['0'], num1: 10, age: 21, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10007, name: '', nickname: '', role: '开发工程师', sex: '0', sex2: ['0'], num1: 5, age: 29, address: '深圳市南山区', date12: '2020-01-02', date13: '2020-09-20' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '产品经理', sex: '', sex2: [], num1: 2, age: 35, address: '深圳市南山区', date12: '', date13: '' }
      ]
    }

    return {
      sexOptions: [
        { label: '', value: '' },
        { label: '男', value: '1' },
        { label: '女', value: '0' }
      ],
      gridOptions
    }
  },
  methods: {
    formatSex (value: any) {
      if (value === '1') {
        return '男'
      }
      if (value === '0') {
        return '女'
      }
      return ''
    },
    formatMultiSex (values: any[]) {
      if (values) {
        return values.map(val => this.formatSex(val)).join(',')
      }
      return ''
    }
  }
})
</script>
