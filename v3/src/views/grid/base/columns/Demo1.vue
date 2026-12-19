<template>
  <div>
    <vxe-button status="primary" @click="loadColumConfig">更新列配置</vxe-button>
    <vxe-button status="primary" @click="loadColumData">更新列与数据</vxe-button>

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
      loading: false,
      columns: [],
      data: []
    }

    return {
      gridOptions
    }
  },
  methods: {
    loadColumConfig  () {
      // 模拟后台接口
      this.gridOptions.loading = true
      setTimeout(() => {
        this.gridOptions.columns = [
          { type: 'seq', width: 70 },
          { field: 'name', title: '姓名' },
          { field: 'role', title: '岗位' },
          { field: 'age', title: '年龄' }
        ]
        this.gridOptions.data = []
        this.gridOptions.loading = false
      }, 500)
    },
    loadColumData () {
      // 模拟后台接口
      this.gridOptions.loading = true
      setTimeout(() => {
        this.gridOptions.columns = [
          { type: 'seq', width: 70 },
          { field: 'name', title: '姓名' },
          { field: 'sex', title: '性别' },
          { field: 'age', title: '年龄' },
          { field: 'address', title: '地址', showOverflow: true }
        ]
        this.gridOptions.data = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
        ]
        this.gridOptions.loading = false
      }, 500)
    }
  }
})
</script>
