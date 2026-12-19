<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" :disabled="row.sex === '女'" clearable></vxe-input>
      </template>
      <template #name_default="{ row }">
        <span>{{ row.name }}</span>
      </template>
      <template #sex_edit="{ row }">
        <vxe-select v-model="row.sex" :options="sexOptions"></vxe-select>
      </template>
      <template #sex_default="{ row }">
        <span>{{ formatSexLabel(row.sex) }}</span>
      </template>
      <template #startTime_edit="{ row }">
        <vxe-date-picker v-model="row.startTime" :disabled-method="(params) =>disabledStartTimeMethod(params, row)"></vxe-date-picker>
      </template>
      <template #startTime_default="{ row }">
        <span>{{ row.startTime }}</span>
      </template>
      <template #endTime_edit="{ row }">
        <vxe-date-picker v-model="row.endTime" :disabled-method="(params) => disabledEndTimeMethod(params, row)"></vxe-date-picker>
      </template>
      <template #endTime_default="{ row }">
        <span>{{ row.endTime }}</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import XEUtils from 'xe-utils'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  startTime: string
  endTime: string
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      editConfig: { mode: 'row', trigger: 'click' },
      columns: [
        { type: 'seq', width: 60 },
        { field: 'name', title: '姓名', minWidth: 180, editRender: {}, slots: { edit: 'name_edit', default: 'name_default' } },
        { field: 'sex', title: '下拉框', width: 200, editRender: {}, slots: { edit: 'sex_edit', default: 'sex_default' } },
        { field: 'startTime', title: 'Start time', width: 220, editRender: {}, slots: { edit: 'startTime_edit', default: 'startTime_default' } },
        { field: 'endTime', title: '\'End time', width: 220, editRender: {}, slots: { edit: 'endTime_edit', default: 'endTime_default' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, startTime: '', endTime: '2024-12-15', address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, startTime: '2024-11-02', endTime: '2024-11-20', address: '广州市天河区' },
        { id: 10003, name: 'x1111', nickname: 'T3', role: '产品经理', sex: '男', age: 32, startTime: '', endTime: '', address: '深圳市南山区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, startTime: '2024-10-15', endTime: '', address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, startTime: '', endTime: '', address: '深圳市南山区' }
      ]
    }

    return {
      sexOptions: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ],
      gridOptions
    }
  },
  methods: {
    formatSexLabel (val: string) {
      const item = this.sexOptions.find(item => item.value === val)
      return item ? item.label : val
    },
    disabledStartTimeMethod ({ date }: any, row: RowVO) {
      const endTime = row.endTime
      if (endTime) {
        const eDate = XEUtils.toStringDate(endTime)
        return date >= eDate
      }
      return false
    },
    disabledEndTimeMethod ({ date }: any, row: RowVO) {
      const startTime = row.startTime
      if (startTime) {
        const sDate = XEUtils.toStringDate(startTime)
        return date <= sDate
      }
      return false
    }
  }
})
</script>
