<template>
  <div>
    <p>
      <vxe-button @click="insertEvent">新增</vxe-button>
      <vxe-button @click="removeEvent">移除</vxe-button>
      <vxe-button @click="saveEvent">保存</vxe-button>
      <vxe-button @click="revertEvent">还原</vxe-button>
    </p>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      keep-source
      :data="tableData"
      :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name" type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.sex" type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-input v-model="row.age" type="text"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column title="操作">
        <template #default="{ row }">
          <vxe-button v-if="!hasAddRow(row)" @click="revertRow(row)">还原</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTableInstance } from 'vxe-table'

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
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '1', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '1', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
    ]

    return {
      tableData
    }
  },
  methods: {
    hasAddRow (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        return $table.isInsertByRow(row)
      }
      return false
    },
    async insertEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      const record = {
        sex: '1'
      }
      if ($table) {
        const { row: newRow } = await $table.insert(record)
        await $table.setEditCell(newRow, 'sex')
      }
    },
    async removeEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const selectRecords = $table.getCheckboxRecords()
        if (selectRecords.length) {
          const type = await VxeUI.modal.confirm('您确定要删除选中的数据吗?')
          if (type === 'confirm') {
            await $table.removeCheckboxRow()
          }
        } else {
          VxeUI.modal.message({ content: '请至少选择一条数据', status: 'error' })
        }
      }
    },
    revertRow  (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        return $table.revertData(row)
      }
    },
    async  revertEvent  () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const type = await VxeUI.modal.confirm('您确定要还原数据吗?')
        if (type === 'confirm') {
          await $table.revertData()
        }
      }
    },
    saveEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const { insertRecords, removeRecords, updateRecords } = $table.getRecordset()
        VxeUI.modal.alert(`insertRecords=${insertRecords.length} removeRecords=${removeRecords.length} updateRecords=${updateRecords.length}`)
      }
    }
  }
})
</script>
