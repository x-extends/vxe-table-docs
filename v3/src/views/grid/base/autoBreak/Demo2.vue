<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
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
    const gridOptions: VxeGridProps<RowVO> = {
      showOverflow: false,
      height: 400,
      cellConfig: {
        maxHeight: 100
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '列头自动换行列头自动换行行列头自动换行', width: 120 },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行 内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行', role: '设计师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理 产品经理产品经理 产品经理 产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10005, name: '内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行 内容自动换行内容自动换行内容自动换行内容自动换行自动换行内容自动换行自动换行内容自动换行内容自动换行内容自动换行内容自动换行内容自动换行自动换行内容自动换行自动换行内容自动换行', role: '设计师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10006, name: '王五3', role: '开发工程师开发工程师开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师 开发工程师开发工程师', sex: '男', age: 32, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
