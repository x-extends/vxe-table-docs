<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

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
      border: true,
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'name',
          title: '姓名',
          titleSuffix: {
            content: '提示内容'
          }
        },
        {
          field: 'sex',
          title: '性别',
          titleSuffix: {
            icon: 'vxe-icon-user-fill',
            iconStatus: 'primary',
            useHtml: true,
            content: '点击链接：<a href="https://vxeui.com" target="_blank" style="color:#95c7fb;">vxe-ui 官网</a>'
          }
        },
        {
          field: 'age',
          title: '年龄',
          titleSuffix: {
            icon: 'vxe-icon-warning-circle-fill',
            iconStatus: 'warning',
            content: '警告提示'
          }
        },
        {
          field: 'address',
          title: '地址',
          titleSuffix: {
            icon: 'vxe-icon-warning-triangle-fill',
            iconStatus: 'error',
            content: '错误提示'
          }
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
