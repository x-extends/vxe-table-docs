<template>
  <div>
    <vxe-button status="primary" @click="loadList(3)">加载3条</vxe-button>
    <vxe-button status="primary" @click="loadList(0)">加载0条</vxe-button>

    <vxe-grid v-bind="gridOptions" v-on="gridEvents"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import type { VxeGridProps, VxeGridListeners } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const allList: RowVO[] = [
  { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
  { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
]

const gridOptions = reactive<VxeGridProps<RowVO>>({
  rowConfig: {
    keyField: 'id'
  },
  columns: [
    { type: 'seq', width: 70 },
    { field: 'name', title: '姓名' },
    { field: 'sex', title: '性别' },
    { field: 'age', title: '年龄' }
  ],
  data: allList
})

const gridEvents: VxeGridListeners<RowVO> = {
  ready () {
    console.log('ready 表格准备就绪')
  },
  dataChange () {
    console.log('data-change 数据列表发生改变')
  },
  initRendered () {
    console.log('init-rendered 数据列表被赋值并首次渲染完成')
  },
  dataRendered () {
    console.log('data-rendered 数据列表被赋值并渲染完成')
  }
}

const loadList = (size: number) => {
  gridOptions.data = allList.slice(0, size)
}
</script>
