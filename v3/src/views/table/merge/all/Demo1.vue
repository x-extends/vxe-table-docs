<template>
  <div>
    <vxe-button @click="setMerge1">设置合并1</vxe-button>
    <vxe-button @click="setMerge2">设置合并2</vxe-button>
    <vxe-button status="success" @click="saveMergeData">获取合并规则</vxe-button>

    <vxe-table
      border
      :column-config="columnConfig"
      :data="tableData"
      :merge-cells="mergeCells">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-colgroup title="Group1" field="group1" header-align="center">
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="age" title="年龄"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup title="Group2" field="group2" header-align="center">
        <vxe-colgroup title="Attr1" field="attr1" header-align="center">
          <vxe-column field="attr3" title="Attr3"></vxe-column>
          <vxe-column field="attr4" title="Attr4"></vxe-column>
        </vxe-colgroup>
        <vxe-colgroup title="Attr2" field="attr2" header-align="center">
          <vxe-column field="attr5" title="Attr5"></vxe-column>
          <vxe-column field="attr6" title="Attr6"></vxe-column>
        </vxe-colgroup>
      </vxe-colgroup>
      <vxe-column field="address" title="地址"></vxe-column>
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
  attr3: number
  attr4: number
  attr5: number
  attr6: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 46, attr3: 22, attr4: 100, attr5: 66, attr6: 86, address: '广州市天河区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 0, attr3: 22, attr4: 0, attr5: 0, attr6: 0, address: '' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '' },
      { id: 10005, name: '张三5', role: '测试工程师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '' },
      { id: 10006, name: '李四6', role: '开发工程师', sex: '男', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '' }
    ]

    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      resizable: true
    }

    const mergeCells: VxeTablePropTypes.MergeCells = [
      { row: 0, col: 4, rowspan: 1, colspan: 2 },
      { row: 2, col: 4, rowspan: 1, colspan: 2 },
      { row: 0, col: 6, rowspan: 4, colspan: 1 },
      { row: 0, col: 7, rowspan: 4, colspan: 1 },
      { row: 0, col: 8, rowspan: 4, colspan: 1 }
    ]

    return {
      tableData,
      columnConfig,
      mergeCells
    }
  },
  methods: {
    setMerge1 () {
      this.mergeCells = [
        { row: 1, col: 1, rowspan: 2, colspan: 2 },
        { row: 2, col: 4, rowspan: 3, colspan: 2 }
      ]
    },
    setMerge2 () {
      this.mergeCells = [
        { row: 0, col: 4, rowspan: 1, colspan: 2 },
        { row: 2, col: 4, rowspan: 1, colspan: 2 },
        { row: 0, col: 6, rowspan: 4, colspan: 1 },
        { row: 0, col: 7, rowspan: 4, colspan: 1 },
        { row: 0, col: 8, rowspan: 6, colspan: 1 }
      ]
    },
    saveMergeData () {
      console.log(this.mergeCells)
    }
  }
})
</script>
