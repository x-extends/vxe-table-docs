<template>
  <div>
    <vxe-table
      border
      :row-config="rowConfig"
      :column-config="columnConfig"
      :row-drag-config="rowDragConfig"
      :data="tableData">
      <vxe-column field="name" title="姓名" drag-sort></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTablePropTypes } from 'vxe-table'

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
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const rowConfig: VxeTablePropTypes.RowConfig<RowVO> = {
      drag: true
    }

    const columnConfig: VxeTablePropTypes.ColumnConfig<RowVO> = {
    }

    const rowDragConfig: VxeTablePropTypes.RowDragConfig<RowVO> = {
      async dragEndMethod () {
        const type = await VxeUI.modal.confirm({
          content: '请是否确认调整顺序？'
        })
        if (type === 'confirm') {
          return true
        } else {
          VxeUI.modal.message({
            content: '操作已取消',
            status: 'warning'
          })
        }
        return false
      }
    }

    return {
      tableData,
      rowConfig,
      columnConfig,
      rowDragConfig
    }
  }
})
</script>
