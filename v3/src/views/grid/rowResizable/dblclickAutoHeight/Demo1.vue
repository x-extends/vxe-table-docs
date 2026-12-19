<template>
  <div>
    <vxe-button status="primary" @click="updateHeight(gridOptions.data[1], 50)">设置第二行高度50</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'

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
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      cellConfig: {
        height: 60
      },
      rowConfig: {
        resizable: true
      },
      resizableConfig: {
        isDblclickAutoHeight: true
      },
      columns: [
        { type: 'seq', width: 70, rowResize: true },
        { field: 'name', title: '姓名', width: 200 },
        { field: 'role', title: '岗位', width: 100 },
        { field: 'age', title: '年龄', width: 100 },
        { field: 'time', title: '时间', width: 200 },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2 李四2', role: '测试工程师 测试工程师 测试工程师5fffff55 测试工程师gggg22222 测试工程师1hhhh1111 测试工程师jjjjjjj11 测试工程师stjjjjjjj11 测试工程师stjjjjjjj11 测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '男 lMan kkkkkkkkkMan 男 jjjjjjMan 男 jjjMan 男', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师 设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    updateHeight (rowOrId: RowVO | string | number, height: number) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setRowHeight(rowOrId, height)
      }
    }
  }
})
</script>
