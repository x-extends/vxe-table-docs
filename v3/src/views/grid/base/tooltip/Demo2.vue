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
      height: 300,
      showOverflow: true,
      showHeaderOverflow: true,
      showFooterOverflow: true,
      showFooter: true,
      rowConfig: {
        useKey: true
      },
      columnConfig: {
        useKey: true
      },
      headerTooltipConfig: {
        theme: 'dark',
        maxWidth: 200,
        maxHeight: 100
      },
      tooltipConfig: {
        theme: 'light',
        maxWidth: 400,
        maxHeight: 300
      },
      footerTooltipConfig: {
        theme: 'light',
        maxWidth: 200,
        maxHeight: 100
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: 'NameNameNameNameNameNameNameNameNameNameNameNameNameName' },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', width: 160 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区广州市天河区 广州市天河区 广州市天河区广州市天河区广州市天河区广州市天河区 广州市天河区 广州市天河区广州市天河区广州市天河区广州市天河区 广州市天河区 广州市天河区广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区 上海市浦东新区上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 57, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10005, name: '张三5', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 ' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 39, address: '深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 36, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', age: 45, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', role: '开发工程师开发工程师开发工程师p开发工程师开发工程师开发工程师开发工程师', age: 3 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
