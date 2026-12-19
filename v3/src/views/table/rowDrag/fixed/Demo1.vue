<template>
  <div>
    <vxe-table
      border
      :row-config="rowConfig"
      :column-config="columnConfig"
      :data="tableData">
      <vxe-column field="name" title="姓名" fixed="left" width="160"></vxe-column>
      <vxe-column field="role" title="岗位" width="460" drag-sort></vxe-column>
      <vxe-colgroup title="分组1">
        <vxe-column field="sex" title="性别" width="100"></vxe-column>
        <vxe-column field="age" title="年龄" width="440"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup title="分组2">
        <vxe-column field="attr1" title="Attr1" min-width="440"></vxe-column>
        <vxe-column field="attr2" title="Attr2" min-width="240"></vxe-column>
        <vxe-column field="attr3" title="Attr3" min-width="340"></vxe-column>
      </vxe-colgroup>
      <vxe-column field="attr4" title="Attr4" min-width="540"></vxe-column>
      <vxe-column field="address" title="地址" fixed="right" width="200"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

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

    return {
      tableData,
      rowConfig,
      columnConfig
    }
  }
})
</script>
