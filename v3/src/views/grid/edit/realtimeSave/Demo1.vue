<template>
  <div>
    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
      @edit-closed="editClosedEvent">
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
  date: string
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
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
        { field: 'role', title: '岗位', editRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } },
        { field: 'date', title: '日期', editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, date: '', address: '上海市浦东新区' },
        { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, date: '', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, date: '', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, date: '', address: '上海市浦东新区' },
        { id: 10005, name: '', role: '', sex: '1', age: 30, date: '', address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, date: '', address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '0', age: 36, date: '', address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '设计师', sex: '1', age: 39, date: '', address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    async editClosedEvent ({ row, column }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      if ($grid.isUpdateByRow(row)) {
        const field = column.field
        const cellValue = row[field]
        setTimeout(() => {
          VxeUI.modal.message({
            content: `局部保存成功！ ${field}=${cellValue}`,
            status: 'success'
          })
          // 局部更新单元格为已保存状态
          $grid.reloadRow(row, null, field)
        }, 300)
      }
    }
  }
})
</script>
