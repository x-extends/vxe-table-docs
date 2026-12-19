<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  status: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 300,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        {
          field: 'status',
          title: '标签',
          width: 300,
          slots: {
            default: () => {
              return <span>
            <vxe-tag status="info">未开始</vxe-tag>
            <vxe-tag status="success">已完成</vxe-tag>
            <vxe-tag status="primary">待处理</vxe-tag>
            <vxe-tag status="error">已驳回</vxe-tag>
          </span>
            }
          }
        }
      ],
      data: [
        { id: 10001, name: '张三1', status: '1' },
        { id: 10002, name: '李四2', status: '2' },
        { id: 10003, name: '王五3', status: '3' },
        { id: 10004, name: '赵六4', status: '2' },
        { id: 10005, name: '张三5', status: '2' },
        { id: 10006, name: '李四6', status: '3' },
        { id: 10007, name: '王五7', status: '1' },
        { id: 10008, name: '赵六8', status: '1' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
