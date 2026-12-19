<template>
  <div>
    <p>
      <vxe-button @click="tableWidth = '600px'">宽600px</vxe-button>
      <vxe-button @click="tableWidth = '700px'">宽700px</vxe-button>
      <vxe-button @click="tableWidth = '800px'">宽800px</vxe-button>
      <vxe-button @click="tableHeight = '300px'">高300px</vxe-button>
      <vxe-button @click="tableHeight = '500px'">高500px</vxe-button>
      <vxe-button @click="tableHeight = '800px'">高800px</vxe-button>
    </p>

    <div :style="{overflow: 'hidden', width: tableWidth, height: tableHeight}">
      <vxe-table
        border
        auto-resize
        show-footer
        height="100%"
        :data="tableData"
        :footer-data="footerData">
        <vxe-column type="seq" width="70" fixed="left"></vxe-column>
        <vxe-column field="name" title="姓名" width="300"></vxe-column>
        <vxe-column field="sex" title="性别" width="300"></vxe-column>
        <vxe-column field="age" title="年龄" width="300"></vxe-column>
        <vxe-column field="date13" title="日期" width="300"></vxe-column>
        <vxe-column field="address" title="地址" width="200" fixed="right" show-overflow></vxe-column>
      </vxe-table>
    </div>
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
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 36, address: '广州市天河区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 24, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '男', age: 34, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10008, name: '赵六8', role: '设计师', sex: '男', age: 30, address: '广州市天河区' },
      { id: 10009, name: '张三9', role: '测试工程师', sex: '女', age: 28, address: '上海市浦东新区' },
      { id: 100010, name: '李四10', role: '测试工程师', sex: '男', age: 24, address: '深圳市南山区' }
    ]

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '平均', num: 3.5, age: 29 },
      { seq: '和值', num: 35, age: 290 }
    ]

    return {
      tableWidth: '',
      tableHeight: '300px',
      tableData,
      footerData
    }
  }
})
</script>
