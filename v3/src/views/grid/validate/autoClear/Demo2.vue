<template>
  <div>
    <div>
      <vxe-button status="primary" @click="addEvent">新增</vxe-button>
      <vxe-button status="success" @click="saveEvent">保存</vxe-button>
    </div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <vxe-button v-if="hasEditStatus(row)" mode="text" status="success" @click="saveRowEvent(row)">保存</vxe-button>
        <vxe-button v-else mode="text" status="primary" @click="editRowEvent(row)">编辑</vxe-button>
        <vxe-button mode="text" status="error" @click="delRowEvent(row)">删除</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridProps, VxeGridInstance } from 'vxe-table'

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
      height: 300,
      columnConfig: {
        resizable: true
      },
      editConfig: {
        trigger: 'manual',
        mode: 'row',
        showStatus: true,
        autoClear: false
      },
      validConfig: {
        msgMode: 'full',
        autoClear: false
      },
      editRules: {
        name: [
          { required: true, message: '必须填写' }
        ],
        role: [
          { required: true, message: '必须填写' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
        { field: 'role', title: '岗位', editRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } },
        { field: 'date', title: '日期', editRender: { name: 'VxeInput' } },
        { field: 'action', title: '操作', slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '', role: '', sex: '1', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    hasEditStatus (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        return $grid.isEditByRow(row)
      }
    },
    async editRowEvent (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      // 校验行
      const errMap = await $grid.validate(true)
      if (errMap) {
        return
      }
      await $grid.setEditRow(row)
    },
    async saveRowEvent (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      // 校验行
      const errMap = await $grid.validate(row)
      if (errMap) {
        VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        return
      }
      $grid.clearEdit()
      VxeUI.modal.message({ status: 'success', content: '保存成功！' })
    },
    async delRowEvent (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      await $grid.remove(row)
    },
    async addEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      // 校验行
      const errMap = await $grid.validate(true)
      if (errMap) {
        return
      }
      const record = {
        name: `Name${Date.now()}`,
        sex: '1',
        date12: '2021-01-01'
      }
      const { row: newRow } = await $grid.insertAt(record)
      await $grid.setEditRow(newRow)
      await $grid.validate(newRow)
    },
    async saveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const errMap = await $grid.validate(true)
      if (errMap) {
        VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        return
      }
      VxeUI.modal.message({ status: 'success', content: '校验成功！' })
    }
  }
})
</script>
