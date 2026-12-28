<template>
  <div>
    <div>
      <vxe-button status="primary" @click="addEvent">新增</vxe-button>
      <vxe-button status="success" @click="saveEvent">保存</vxe-button>
    </div>

    <vxe-table
      border
      show-overflow
      keep-source
      height="300"
      ref="tableRef"
      :data="tableData"
      :edit-rules="validRules"
      :valid-config="validConfig"
      :edit-config="{trigger: 'manual', mode: 'row', showStatus: true, autoClear: false}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="role" title="岗位" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="date" title="日期" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="action" title="操作">
        <template #default="{ row }">
          <vxe-button v-if="hasEditStatus(row)" mode="text" status="success" @click="saveRowEvent(row)">保存</vxe-button>
          <vxe-button v-else mode="text" status="primary" @click="editRowEvent(row)">编辑</vxe-button>
          <vxe-button mode="text" status="error" @click="delRowEvent(row)">删除</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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
      { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, address: '上海市浦东新区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '', role: '', sex: '1', age: 30, address: '上海市浦东新区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
    ]

    const validRules: VxeTablePropTypes.EditRules<RowVO> = {
      name: [
        { required: true, message: '必须填写' }
      ],
      role: [
        { required: true, message: '必须填写' }
      ]
    }

    const validConfig: VxeTablePropTypes.ValidConfig<RowVO> = {
      msgMode: 'full',
      autoClear: false
    }

    return {
      tableData,
      validRules,
      validConfig
    }
  },
  methods: {
    hasEditStatus (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        return $table.isEditByRow(row)
      }
    },
    async editRowEvent (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if (!$table) {
        return
      }
      // 校验行
      const errMap = await $table.validate(true)
      if (errMap) {
        return
      }
      await $table.setEditRow(row)
    },
    async saveRowEvent (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if (!$table) {
        return
      }
      // 校验行
      const errMap = await $table.validate(row)
      if (errMap) {
        VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        return
      }
      $table.clearEdit()
      VxeUI.modal.message({ status: 'success', content: '保存成功！' })
    },
    async delRowEvent (row: RowVO) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if (!$table) {
        return
      }
      await $table.remove(row)
    },
    async addEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if (!$table) {
        return
      }
      // 校验行
      const errMap = await $table.validate(true)
      if (errMap) {
        return
      }
      const record = {
        name: `Name${Date.now()}`,
        sex: '1',
        date12: '2021-01-01'
      }
      const { row: newRow } = await $table.insertAt(record)
      await $table.setEditRow(newRow)
      await $table.validate(newRow)
    },
    async saveEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if (!$table) {
        return
      }
      const errMap = await $table.validate(true)
      if (errMap) {
        VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        return
      }
      VxeUI.modal.message({ status: 'success', content: '校验成功！' })
    }
  }
})
</script>
