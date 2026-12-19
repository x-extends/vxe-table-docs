<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @row-dragstart="rowDragstartEvent"
      @row-dragend="rowDragendEvent">
    </vxe-grid>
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
      border: true,
      rowConfig: {
        drag: true
      },
      columns: [
        { type: 'seq', width: 80, dragSort: true },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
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
  },
  methods: {
    rowDragstartEvent ({ row }) {
      console.log(`拖拽开始 ${row.name}`)
    },
    rowDragendEvent ({ newRow, oldRow, dragPos }) {
      console.log(`拖拽完成，被拖拽行：${oldRow.name} 目标行：${newRow.name} 目标位置：${dragPos}`)
    }
  }
})
</script>
