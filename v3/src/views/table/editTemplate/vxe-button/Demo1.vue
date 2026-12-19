<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="180">
        <template #edit="{ row }">
          <vxe-input v-model="row.name" clearable></vxe-input>
        </template>
        <template #default="{ row }">
          <span>{{ row.name }}</span>
        </template>
      </vxe-column>
      <vxe-column field="action" title="操作" width="180">
        <template #default="{ row }">
          <vxe-button mode="text" status="primary" @click="approveRow(row)">通过</vxe-button>
          <vxe-button mode="text" status="error" @click="rejectionRow(row)">驳回</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', address: '深圳市南山区' }
    ]

    return {
      tableData
    }
  },
  methods: {
    approveRow (row: RowVO) {
      VxeUI.modal.message({
        content: `通过审批：${row.name}`,
        status: 'success'
      })
    },
    rejectionRow (row: RowVO) {
      VxeUI.modal.message({
        content: `驳回审批：${row.name}`,
        status: 'error'
      })
    }
  }
})
</script>
