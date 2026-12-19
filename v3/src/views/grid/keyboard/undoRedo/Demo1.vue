<template>
  <div>
    <vxe-button status="primary" @click="addEvent">新增</vxe-button>
    <vxe-button status="success" @click="getInsertEvent">获取新增的数据</vxe-button>

    <vxe-button status="error" @click="removeSelectEvent">批量删除</vxe-button>
    <vxe-button status="success" @click="getRemoveEvent">获取已删除数据</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <vxe-button mode="text" status="error" @click="removeRow(row)">删除</vxe-button>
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
      height: 500,
      mouseConfig: {
        selected: true
      },
      keyboardConfig: {
        isEdit: true,
        isArrow: true,
        isEnter: true,
        isTab: true,
        isDel: true,
        isBack: true,
        isEsc: true,
        isUndoRedo: true
      },
      editConfig: {
        trigger: 'dblclick',
        mode: 'cell',
        showStatus: true
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } },
        { field: 'action', title: '操作', width: 140, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '测试工程师', sex: '男', age: 21, address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '开发工程师', sex: '女', age: 20, address: '上海市浦东新区' },
        { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, address: '上海市浦东新区' },
        { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    async addEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const record = {
          name: `Name_${new Date().getTime()}`
        }
        const { row: newRow } = await $grid.insert(record)
        $grid.setEditRow(newRow, true)
      }
    },
    getInsertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const insertRecords = $grid.getInsertRecords()
        VxeUI.modal.alert(`新增：${insertRecords.length} 行`)
      }
    },
    async removeRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.remove(row)
        VxeUI.modal.message({
          content: '数据已删除',
          status: 'success'
        })
      }
    },
    async removeSelectEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const selectRecords = $grid.getCheckboxRecords()
        if (selectRecords.length > 0) {
          $grid.removeCheckboxRow()
          VxeUI.modal.message({
            content: '已删除选中',
            status: 'success'
          })
        } else {
          VxeUI.modal.message({
            content: '未选择数据',
            status: 'info'
          })
        }
      }
    },
    getRemoveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const removeRecords = $grid.getRemoveRecords()
        VxeUI.modal.alert(`删除：${removeRecords.length} 行`)
      }
    }
  }
})
</script>
