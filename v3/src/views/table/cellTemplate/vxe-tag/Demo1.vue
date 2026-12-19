<template>
  <div>
    <vxe-table
      border
      show-overflow
      height="300"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="status" title="标签" width="300">
        <template #default>
          <vxe-tag status="info">未开始</vxe-tag>
          <vxe-tag status="success">已完成</vxe-tag>
          <vxe-tag status="primary">待处理</vxe-tag>
          <vxe-tag status="error">已驳回</vxe-tag>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface RowVO {
  id: number
  name: string
  status: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', status: '1' },
      { id: 10002, name: '李四2', status: '2' },
      { id: 10003, name: '王五3', status: '3' },
      { id: 10004, name: '赵六4', status: '2' },
      { id: 10005, name: '张三5', status: '2' },
      { id: 10006, name: '李四6', status: '3' },
      { id: 10007, name: '王五7', status: '1' },
      { id: 10008, name: '赵六8', status: '1' }
    ]

    return {
      tableData
    }
  }
})
</script>
