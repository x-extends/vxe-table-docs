<template>
  <div>
    <vxe-button status="primary" @click="addEvent">新增</vxe-button>
    <vxe-button status="error" @click="removeEvent">删除</vxe-button>
    <vxe-button status="success" @click="saveEvent">保存</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #name_default="slotParams">
        <vxe-input v-if="slotParams.row.isEdit" v-model="slotParams.row.name" @change="changeEditEvent(slotParams)"></vxe-input>
        <span v-else>{{ slotParams.row.name }}</span>
      </template>

      <template #sex_default="slotParams">
        <vxe-select v-if="slotParams.row.isEdit" v-model="slotParams.row.sex" :options="sexList" @change="changeEditEvent(slotParams)"></vxe-select>
        <span v-else>{{ slotParams.row.sex }}</span>
      </template>

      <template #age_default="slotParams">
        <vxe-input v-if="slotParams.row.isEdit" v-model="slotParams.row.age" @change="changeEditEvent(slotParams)"></vxe-input>
        <span v-else>{{ slotParams.row.age }}</span>
      </template>

      <template #action="{ row }">
        <vxe-button v-if="row.isEdit" mode="text" status="success" :loading="row.isLoading" @click.stop="handleRowSave(row)">保存</vxe-button>
        <vxe-button v-else mode="text" status="primary" @click.stop="handleRowEdit(row)">编辑</vxe-button>
        <vxe-button v-if="row.isEdit" mode="text" @click.stop="cancelRowEdit(row)">取消</vxe-button>
        <vxe-button mode="text" status="error" @click.stop="handleRowRemove(row)">删除</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  isEdit: boolean
  isLoading: boolean
}

export default Vue.extend({
  data () {
    const sexList = [
      { label: '男', value: '男' },
      { label: '女', value: '女' }
    ]

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'manual',
        mode: 'row',
        showStatus: true
      },
      validConfig: {
        msgMode: 'full'
      },
      editRules: {
        name: [
          { required: true, message: '必须填写' }
        ],
        sex: [
          { required: true, message: '必须填写' }
        ]
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' }, slots: { default: 'name_default' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeSelect', options: sexList }, slots: { default: 'sex_default' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' }, slots: { default: 'age_default' } },
        { field: 'action', title: '操作', width: 160, slots: { default: 'action' } }
      ],
      data: []
    }

    return {
      gridOptions,
      sexList
    }
  },
  created () {
    this.loadList()
  },
  methods: {
    loadList () {
      // 模拟后端接口
      this.gridOptions.loading = true
      setTimeout(() => {
        this.gridOptions.data = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', isEdit: false, isLoading: false },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', isEdit: false, isLoading: false },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', isEdit: false, isLoading: false },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', isEdit: false, isLoading: false }
        ]
        this.gridOptions.loading = false
      }, 200)
    },
    handleRowEdit (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      row.isEdit = true
      // 激活不自动聚焦
      $grid.setEditRow(row)
      // 激活并自动聚焦第一个可编辑列
      // $grid.setEditRow(row, true)
    },
    async cancelRowEdit (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      row.isEdit = false
      await $grid.clearEdit(row)
      await $grid.clearValidate(row)
    },
    async handleRowRemove  (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      $grid.remove(row)
    },
    async handleRowSave (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const errMap = await $grid.fullValidate(row)
      if (errMap) {
        // 将校验不通过行显示编辑状态
        XEUtils.each(errMap, errRules => {
          errRules.forEach(errRule => {
            this.handleRowEdit(errRule.row)
          })
        })
        VxeUI.modal.message({
          status: 'error',
          content: '校验不通过！'
        })
        return
      }
      row.isLoading = true
      // 模拟后端接口
      setTimeout(() => {
        VxeUI.modal.message({
          status: 'success',
          content: '保存成功'
        })
        row.isLoading = false
        this.cancelRowEdit(row)
      }, 300)
    },
    async addEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const record = {
        isEdit: false,
        isLoading: false
      }
      const { row: newRow } = await $grid.insert(record)
      this.handleRowEdit(newRow)
    },
    async removeEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const selectRecords = $grid.getCheckboxRecords()
      if (selectRecords.length > 0) {
        const type = await VxeUI.modal.confirm({
          title: '系统提示',
          content: '请您确认是否删除？'
        })
        if (type === 'confirm') {
          $grid.removeCheckboxRow()
          VxeUI.modal.message({
            content: '已删除选中',
            status: 'success'
          })
        }
      } else {
        VxeUI.modal.message({
          content: '未选择数据',
          status: 'info'
        })
      }
    },
    async saveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const errMap = await $grid.fullValidate()
      if (errMap) {
        // 将校验不通过行显示编辑状态
        XEUtils.each(errMap, errRules => {
          errRules.forEach(errRule => {
            this.handleRowEdit(errRule.row)
          })
        })
        VxeUI.modal.message({
          status: 'error',
          content: '校验不通过！'
        })
        return
      }
      const { insertRecords, updateRecords, removeRecords } = $grid.getRecordset()
      if (insertRecords.length > 0 || updateRecords.length > 0 || removeRecords.length > 0) {
        console.log(`新增：${insertRecords.length} 行，修改：${updateRecords.length} 行，删除：${removeRecords.length} 行`)
        this.loadList()
        VxeUI.modal.message({
          content: '保存成功',
          status: 'success'
        })
      } else {
        VxeUI.modal.message({
          content: '数据未改动',
          status: 'warning'
        })
      }
    },
    changeEditEvent (slotParams: any) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.updateStatus(slotParams)
      }
    }
  }
})
</script>
