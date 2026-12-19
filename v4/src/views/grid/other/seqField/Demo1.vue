<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  seqNum?: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  loading: false,
  height: 300,
  columns: [
    { field: 'seqNum', title: '序号', width: 70 },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' },
    { field: 'address', title: '地址', showOverflow: true }
  ],
  data: []
})

// 模拟后端接口
const loadList = () => {
  gridOptions.loading = true
  setTimeout(() => {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
    ]
    tableData.forEach((row, i) => {
      row.seqNum = i + 1
    })
    gridOptions.data = tableData
    gridOptions.loading = false
  }, 200)
}

loadList()
</script>
