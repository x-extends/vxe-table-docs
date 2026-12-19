<template>
  <div>
    <vxe-button status="primary" @click="insertEvent">新增</vxe-button>
    <vxe-button status="error" @click="changeRow(2)">修改第三行</vxe-button>
    <vxe-button status="success" @click="saveAll()">全部保存</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <vxe-button mode="text" status="error" @click="changeName(row)">修改 name=xxx</vxe-button>
        <vxe-button mode="text" status="error" @click="changeAge(row)">修改 age=18</vxe-button>
        <vxe-button mode="text" status="success" @click="saveRow(row)">局部保存</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'
import { VxeUI } from 'vxe-pc-ui'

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
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      editConfig: {
        trigger: 'click',
        mode: 'cell',
        showStatus: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 120, editRender: { name: 'input' } },
        { field: 'sex', title: '性别', editRender: { name: 'input' } },
        { field: 'age', title: '年龄', editRender: { name: 'input' } },
        { title: '操作', width: 320, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    async insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const newRecord = {}
        const { row: newRow } = await $grid.insert(newRecord)
        $grid.setEditRow(newRow)
      }
    },
    changeName (row: RowVO) {
      row.name = `Name_${Date.now()}`
    },
    changeAge (row: RowVO) {
      row.age = 18
    },
    changeRow (index: number) {
      const row = this.gridOptions.data[index]
      if (row) {
        row.sex = '女'
        row.age = 22
      }
    },
    saveRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        if ($grid.isUpdateByRow(row)) {
          const newRecord = {}
          $grid.reloadRow(row, newRecord)
          VxeUI.modal.message({
            content: '保存成功',
            status: 'success'
          })
        } else {
          VxeUI.modal.message({
            content: '数据未改动',
            status: 'info'
          })
        }
      }
    },
    saveAll () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const insertRecords = $grid.getInsertRecords()
        const updateRecords = $grid.getUpdateRecords()
        if (insertRecords.length || updateRecords.length) {
          const newList = [...insertRecords, ...this.gridOptions.data]
          this.gridOptions.data = newList
          VxeUI.modal.message({
            content: '保存成功',
            status: 'success'
          })
        } else {
          VxeUI.modal.message({
            content: '数据未改动',
            status: 'info'
          })
        }
      }
    }
  }
})
</script>
