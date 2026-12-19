<template>
  <div>
    <p>
      <vxe-button @click="pendingSelectEvent(true)">将已选行标记删除</vxe-button>
      <vxe-button @click="pendingSelectEvent(false)">将已选行取消标记</vxe-button>
      <vxe-button @click="getPendingEvent">获取标记行</vxe-button>
      <vxe-button @click="clearPendingEvent">清除所有标记行</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text"></vxe-input>
      </template>
      <template #role_edit="{ row }">
        <vxe-input v-model="row.role" type="text" placeholder="请输入昵称"></vxe-input>
      </template>
      <template #num6_edit="{ row }">
        <vxe-number-input v-model="row.num6" type="number" placeholder="请输入数值"></vxe-number-input>
      </template>
      <template #date12_edit="{ row }">
        <vxe-date-picker v-model="row.date12" type="date" placeholder="请选择日期"></vxe-date-picker>
      </template>
      <template #date13_edit="{ row }">
        <vxe-input v-model="row.date13" type="week" placeholder="请选择日期"></vxe-input>
      </template>
      <template #address_edit="{ row }">
        <vxe-input v-model="row.address" type="text"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  sex2: string[]
  num1: number
  age: number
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
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名', editRender: { autofocus: '.vxe-input--inner' }, slots: { edit: 'name_edit' } },
        { field: 'role', title: '岗位', editRender: {}, slots: { edit: 'role_edit' } },
        { field: 'num6', title: 'Number', editRender: {}, slots: { edit: 'num6_edit' } },
        { field: 'date12', title: '日期', editRender: {}, slots: { edit: 'date12_edit' } },
        { field: 'date13', title: 'Week', editRender: {}, slots: { edit: 'date13_edit' } },
        { field: 'address', title: '地址', editRender: {}, slots: { edit: 'address_edit' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '深圳市南山区', date12: '2020-09-10', date13: '' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['1'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    pendingSelectEvent (status: boolean) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const selectRecords = $grid.getCheckboxRecords()
        $grid.setPendingRow(selectRecords, status)
        $grid.clearCheckboxRow()
      }
    },
    getPendingEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const pendingRecords = $grid.getPendingRecords()
        VxeUI.modal.alert(pendingRecords.length)
      }
    },
    clearPendingEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.clearPendingRow()
      }
    }
  }
})
</script>
