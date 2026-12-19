<template>
  <div>
    <p>
      <vxe-checkbox v-model="column.visible" v-for="(column,index) in columns" :key="index">{{ column.title }}</vxe-checkbox>
      <vxe-button @click="refreshColEvent">刷新列信息</vxe-button>
      <vxe-button @click="resetColEvent">重置个性化设置</vxe-button>
    </p>

    <vxe-table
      border
      ref="tableRef"
      height="500"
      :loading="loading"
      :data="tableData">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" :visible="false"></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-colgroup title="基本信息">
        <vxe-column field="sex" title="性别" :visible="false"></vxe-column>
        <vxe-column field="age" title="年龄"></vxe-column>
        <vxe-colgroup title="其他信息">
          <vxe-column field="rate" title="Rate"></vxe-column>
          <vxe-column field="flag" title="Flag"></vxe-column>
        </vxe-colgroup>
      </vxe-colgroup>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableDefines, VxeTableInstance } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
    ]

    const columns: VxeTableDefines.ColumnInfo<RowVO>[] = []

    return {
      loading: false,
      tableData,
      columns
    }
  },
  methods: {
    refreshColEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.refreshColumn()
      }
    },
    resetColEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.resetColumn()
      }
    }
  },
  created () {
    setTimeout(() => {
      this.$nextTick(() => {
        // 获取所有列配置
        const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
        if ($table) {
          this.loading = true
          this.columns = $table.getColumns()
          setTimeout(() => {
            this.loading = false
          }, 800)
        }
      })
    }, 100)
  }
})
</script>
