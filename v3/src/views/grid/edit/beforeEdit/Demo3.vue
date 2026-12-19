<template>
  <div>
    编辑模式：<vxe-radio-group v-model="editConfig.mode">
      <vxe-radio-button checked-value="cell" content="cell"></vxe-radio-button>
      <vxe-radio-button checked-value="row" content="row"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-grid ref="gridRef" v-bind="gridOptions" @cell-click="cellClickEvent"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance, VxeTablePropTypes } from 'vxe-table'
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
    const editConfig: VxeTablePropTypes.EditConfig<RowVO> = {
      trigger: 'manual',
      mode: 'cell'
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      loading: false,
      rowConfig: {
        keyField: 'id'
      },
      editConfig,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      editConfig
    }
  },
  methods: {
    cellClickEvent ({ row, column }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const editInfo = $grid.getEditCell()
        // 如果是已经是编辑状态
        if (this.editConfig.mode === 'cell') {
          if (editInfo && editInfo.row === row && editInfo.column.field === column.field) {
            return
          }
        } else {
          if (editInfo && editInfo.row === row) {
            return
          }
        }
        // 模拟异步判断
        this.gridOptions.loading = true
        setTimeout(() => {
          this.gridOptions.loading = false
          if (row.name === '李四2') {
            VxeUI.modal.message({
              content: '不允许编辑',
              status: 'error'
            })
            return
          }
          $grid.setEditCell(row, column)
        }, 300)
      }
    }
  }
})
</script>
