<template>
  <div>
    <p>
      <vxe-button @click="loadList">加载数据</vxe-button>
    </p>

    <div style="height: 400px;">
      <vxe-table
        border
        min-height="200"
        max-height="100%"
        :loading="loading"
        :row-config="{isHover: true}"
        :data="tableData">
        <vxe-column type="seq" width="70"></vxe-column>
        <vxe-column field="name" title="姓名"></vxe-column>
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="age" title="年龄"></vxe-column>
        <vxe-column field="address" title="地址" show-overflow></vxe-column>
      </vxe-table>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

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

    return {
      loading: false,
      tableData
    }
  },
  methods: {
    // 模拟后端接口
    loadList () {
      this.loading = true
      setTimeout(() => {
        this.tableData = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
          { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
          { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
          { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
          { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
          { id: 10009, name: '张三9', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区' },
          { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 44, address: '这是一段地址文本' },
          { id: 10011, name: '王五11', role: '开发工程师', sex: '男', age: 48, address: '这是一段地址文本' },
          { id: 10012, name: '赵六12', role: '测试工程师', sex: '男', age: 37, address: '这是一段地址文本' }
        ]
        this.loading = false
      }, 300)
    }
  }
})
</script>
