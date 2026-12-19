<template>
  <div>
    <vxe-table
      border
      :row-config="rowConfig"
      :data="tableData">
      <vxe-column type="seq" width="70" fixed="left" row-resize></vxe-column>
      <vxe-column field="name" title="姓名" width="100" fixed="left"></vxe-column>
      <vxe-column field="sex" title="性别" width="100"></vxe-column>
      <vxe-column field="age" title="年龄" width="100"></vxe-column>
      <vxe-column field="attr1" title="attr1" width="200"></vxe-column>
      <vxe-column field="attr2" title="attr2" width="200"></vxe-column>
      <vxe-column field="attr3" title="attr3" width="200"></vxe-column>
      <vxe-column field="attr4" title="attr4" width="200"></vxe-column>
      <vxe-column field="time" title="Time" width="200"></vxe-column>
      <vxe-column field="address" title="地址" width="200" fixed="right"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTablePropTypes } from 'vxe-table'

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
    const rowConfig: VxeTablePropTypes.RowConfig = {
      resizable: true
    }

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    return {
      rowConfig,
      tableData
    }
  }
})
</script>
