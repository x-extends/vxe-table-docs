<template>
  <div>
    <p>
      <vxe-button @click="insertEvent">新增</vxe-button>
      <vxe-button @click="removeEvent">移除</vxe-button>
      <vxe-button @click="saveEvent">保存</vxe-button>
      <vxe-button @click="revertEvent">还原</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text"></vxe-input>
      </template>
      <template #sex_edit="{ row }">
        <vxe-input v-model="row.sex" type="text"></vxe-input>
      </template>
      <template #age_edit="{ row }">
        <vxe-input v-model="row.age" type="text"></vxe-input>
      </template>
      <template #action="{ row }">
        <vxe-button v-if="!hasAddRow(row)" @click="revertRow(row)">还原</vxe-button>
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
      keepSource: true,
      editConfig: { trigger: 'click', mode: 'cell', showStatus: true },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 60 },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'sex', title: '性别', editRender: {}, slots: { edit: 'sex_edit' } },
        { field: 'age', title: '年龄', editRender: {}, slots: { edit: 'age_edit' } },
        { title: '操作', slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, address: '深圳市南山区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '1', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '1', age: 30, address: '深圳市南山区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    hasAddRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        return $grid.isInsertByRow(row)
      }
      return false
    },
    async insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      const record = {
        sex: '1'
      }
      if ($grid) {
        const { row: newRow } = await $grid.insert(record)
        await $grid.setEditCell(newRow, 'sex')
      }
    },
    async removeEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const selectRecords = $grid.getCheckboxRecords()
        if (selectRecords.length) {
          const type = await VxeUI.modal.confirm('您确定要删除选中的数据吗?')
          if (type === 'confirm') {
            await $grid.removeCheckboxRow()
          }
        } else {
          VxeUI.modal.message({ content: '请至少选择一条数据', status: 'error' })
        }
      }
    },
    revertRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        return $grid.revertData(row)
      }
    },
    async revertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const type = await VxeUI.modal.confirm('您确定要还原数据吗?')
        if (type === 'confirm') {
          await $grid.revertData()
        }
      }
    },
    saveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const { insertRecords, removeRecords, updateRecords } = $grid.getRecordset()
        VxeUI.modal.alert(`insertRecords=${insertRecords.length} removeRecords=${removeRecords.length} updateRecords=${updateRecords.length}`)
      }
    }
  }
})
</script>
