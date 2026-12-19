<template>
  <div>
    <div style="overflow: hidden; height: 500px">
      <vxe-grid v-bind="gridOptions1"></vxe-grid>
      <vxe-grid v-bind="gridOptions2"></vxe-grid>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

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
    const gridOptions1: VxeGridProps<RowVO> = {
      border: true,
      height: '40%',
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    const gridOptions2: VxeGridProps<RowVO> = {
      border: true,
      height: '60%',
      columns: [
        { type: 'seq', width: 70, fixed: 'left' },
        { field: 'name', title: '姓名', width: 300 },
        { field: 'sex', title: '性别', width: 300 },
        { field: 'age', title: '年龄', width: 300 },
        { field: 'date13', title: '日期', width: 300 },
        { field: 'address', title: '地址', width: 200, fixed: 'right', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions1,
      gridOptions2
    }
  }
})
</script>
