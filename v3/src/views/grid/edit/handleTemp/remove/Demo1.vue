<template>
  <div>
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
      height: 400,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell',
        showStatus: true
      },
      columns: [
        { type: 'checkbox', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'input' } },
        { field: 'sex', title: '性别', editRender: { name: 'input' } },
        { field: 'age', title: '年龄', editRender: { name: 'input' } },
        { field: 'action', title: '操作', width: 140, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    async removeRow (row: RowVO) {
      const type = await VxeUI.modal.confirm({
        title: '系统提示',
        content: '请您确认是否删除？'
      })
      if (type === 'confirm') {
        const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
        if ($grid) {
          $grid.remove(row)
          VxeUI.modal.message({
            content: '数据已删除',
            status: 'success'
          })
        }
      }
    },
    async removeSelectEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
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
          } else {
            VxeUI.modal.message({
              content: '未选择数据',
              status: 'info'
            })
          }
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
