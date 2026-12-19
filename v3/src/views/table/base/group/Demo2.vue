<template>
  <div>
    <vxe-toolbar>
      <template #buttons>
        <vxe-button @click="toggleFixedColumn('group0', 'left')">切换第一列固定</vxe-button>
        <vxe-button @click="toggleFixedColumn('group1', 'left')">切换第二列固定</vxe-button>
        <vxe-button @click="toggleFixedColumn('group3', 'right')">切换第四列固定</vxe-button>
        <vxe-button @click="toggleFixedColumn('group4', 'right')">切换第五列固定</vxe-button>
      </template>
    </vxe-toolbar>

    <vxe-table
      border
      ref="tableRef"
      height="400"
      :data="tableData">
      <vxe-colgroup field="group0" title="基本信息">
        <vxe-column type="seq" width="70"></vxe-column>
        <vxe-column field="name" title="姓名" width="180"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="group1" title="分类信息1">
        <vxe-column field="age" title="Age1" width="120"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="group2" title="更多信息">
        <vxe-column field="role" title="岗位" width="300"></vxe-column>
        <vxe-column field="attr1" title="Attr1" width="200"></vxe-column>
        <vxe-colgroup title="详细信息">
          <vxe-column field="sex" title="性别" width="200"></vxe-column>
          <vxe-column field="num" title="数量" width="300"></vxe-column>
        </vxe-colgroup>
      </vxe-colgroup>
      <vxe-colgroup field="group3" title="分类信息2">
        <vxe-column field="attr6" title="Attr6" width="300"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="group4" title="额外信息">
        <vxe-column field="date3" title="日期" width="140"></vxe-column>
        <vxe-column field="address" title="地址" width="200"></vxe-column>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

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
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '这是一段很长的地址文本内容这是一段很长的地址文本内容' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '这是一段很长的地址文本内容这是一段很长的地址文本内容这是一段很长的地址文本内容这是一段很长的地址文本内容这是一段很长的地址文本内容这是一段很长的地址文本内容这是一段很长的地址文本内容这是一段很长的地址文本内容' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
    ]

    return {
      tableData
    }
  },
  methods: {
    toggleFixedColumn  (field: string, type: VxeColumnPropTypes.Fixed) {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        const column = $table.getColumnByField(field)
        if (column) {
          $table.setColumnFixed(column, column.fixed ? null : type)
        }
      }
    }
  }
})
</script>
