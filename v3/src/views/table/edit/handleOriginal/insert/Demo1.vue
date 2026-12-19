<template>
  <div>
    <vxe-button status="primary" @click="addEvent">新增（顶部）</vxe-button>
    <vxe-button status="primary" @click="pushEvent">新增（尾部）</vxe-button>
    <vxe-button status="primary" @click="insertEvent">新增（第三行插入）</vxe-button>
    <vxe-button status="success" @click="getInsertEvent">获取新增的数据</vxe-button>
    <vxe-table
      border
      show-overflow
      height="400"
      ref="tableRef"
      :edit-config="editConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'input'}"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTablePropTypes, VxeTableInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const editConfig: VxeTablePropTypes.EditConfig = {
      trigger: 'click',
      mode: 'cell'
    }

    const insertRecords: RowVO[] = []

    return {
      tableData,
      editConfig,
      insertRecords
    }
  },
  methods: {
    async addEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const record = {
          name: `Name_${new Date().getTime()}`
        }
        const newRow = await $table.createRow(record)
        this.tableData.unshift(newRow)
        this.insertRecords.push(newRow)
        await this.$nextTick()
        // 激活不自动聚焦
        $table.setEditRow(newRow)
        // 激活并自动聚焦
        // $table.setEditRow(newRow, 'name')
        // 激活并自动聚焦
        // $table.setEditCell(newRow, 'name')
      }
    },
    async pushEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const record = {
          name: `Name_${new Date().getTime()}`
        }
        const newRow = await $table.createRow(record)
        this.tableData.push(newRow)
        this.insertRecords.push(newRow)
        await this.$nextTick()
        // 激活并自动聚焦第一个可编辑列
        $table.setEditRow(newRow, true)
      }
    },
    async  insertEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const record = {
          name: `Name_${new Date().getTime()}`
        }
        const newRow = await $table.createRow(record)
        this.tableData.splice(2, 0, newRow)
        this.insertRecords.push(newRow)
        await this.$nextTick()
        $table.setEditCell(newRow, 'name')
      }
    },
    getInsertEvent () {
      VxeUI.modal.alert(`新增：${this.insertRecords.length} 行`)
    }
  }
})
</script>
