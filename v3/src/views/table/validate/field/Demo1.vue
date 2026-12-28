<template>
  <div>
    <div>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
      <vxe-button @click="fullValidEvent">校验全量数据</vxe-button>
    </div>

    <vxe-table
      border
      show-overflow
      keep-source
      height="300"
      ref="tableRef"
      :data="tableData"
      :edit-rules="validRules"
      :edit-config="{trigger: 'click', mode: 'row', showStatus: true}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="_startAndEnd" title="多字段校验" :edit-render="{name: 'VxeDateRangePicker', startField: 'startDate', endField: 'endDate'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="date" title="日期" :edit-render="{name: 'VxeInput'}"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  startDate: string
  endDate: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', startDate: '', endDate: '', sex: '0', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '', startDate: '2026-03-01', endDate: '2026-04-01', sex: '1', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', startDate: '', endDate: '', sex: '', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', startDate: '2026-01-01', endDate: '2026-01-10', sex: '', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '', startDate: '2026-08-14', endDate: '2026-08-26', sex: '1', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', startDate: '2026-10-10', endDate: '026-12-10', sex: '1', age: 21, address: '上海市浦东新区' }
    ]

    const validRules: VxeTablePropTypes.EditRules<RowVO> = {
      _startAndEnd: [
        { field: 'startDate', required: true, message: '请选择开始时间' },
        { field: 'endDate', required: true, message: '请选择结束时间' }
      ]
    }

    return {
      tableData,
      validRules
    }
  },
  methods: {
    async validEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const errMap = await $table.validate()
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    },
    async fullValidEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const errMap = await $table.validate(true)
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    }
  }
})
</script>
