<template>
  <div>
    <p>
      <vxe-button @click="loadList">加载数据</vxe-button>
    </p>

    <div style="height: 400px;">
      <vxe-grid v-bind="gridOptions"></vxe-grid>
    </div>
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
      loading: false,
      minHeight: 200,
      maxHeight: '100%',
      rowConfig: {
        isHover: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  methods: {
  // 模拟后端接口
    loadList () {
      this.gridOptions.loading = true
      setTimeout(() => {
        this.gridOptions.data = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
          { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
          { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
          { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
          { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
          { id: 10009, name: '张三9', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区' },
          { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 44, address: 'test ret' },
          { id: 10011, name: '王五11', role: '开发工程师', sex: '男', age: 48, address: 'test ret' },
          { id: 10012, name: '赵六12', role: '测试工程师', sex: '男', age: 37, address: 'test ret' }
        ]
        this.gridOptions.loading = false
      }, 300)
    }
  }
})
</script>
