<template>
  <div>
    <vxe-toolbar ref="toolbarRef" refresh :refresh-options="refreshOptions"></vxe-toolbar>
    <vxe-table
      ref="tableRef"
      :loading="loading"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeToolbarInstance, VxeTableInstance, VxeToolbarPropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = []

    const refreshOptions: VxeToolbarPropTypes.RefreshOptions = {}

    return {
      loading: false,
      tableData,
      refreshOptions
    }
  },
  methods: {
    // 模拟后端接口
    queryMethod () {
      this.loading = true
      setTimeout(() => {
        const currNow = Date.now()
        this.tableData = [
          { id: 10001, name: '张三1' + currNow + 1, role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
          { id: 10002, name: '李四2' + currNow + 2, role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
          { id: 10003, name: '王五3' + currNow + 3, role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
          { id: 10004, name: '赵六4' + currNow + 4, role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
        ]
        this.loading = false
      }, 300)
    }
  },
  created () {
    this.refreshOptions = {
      queryMethod: this.queryMethod
    }

    this.queryMethod()
  },
  mounted () {
    const $table = this.$refs.tableRef as VxeTableInstance
    const $toolbar = this.$refs.toolbarRef as VxeToolbarInstance
    if ($table && $toolbar) {
      $table.connect($toolbar)
    }
  }
})
</script>
