<template>
  <div>
    <vxe-button status="primary" @click="loadList(3)">加载3条</vxe-button>
    <vxe-button status="primary" @click="loadList(0)">加载0条</vxe-button>

    <vxe-table
      :data="tableData"
      @data-change="dataChangeEvent"
      @init-rendered="initRenderedEvent"
      @data-rendered="dataRenderedEvent"
    >
      <vxe-column type="seq" title="序号" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeTableEvents } from 'vxe-table'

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
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
  { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
]

const tableData = ref<RowVO[]>(allList)

const loadList = (size: number) => {
  tableData.value = allList.slice(0, size)
}

const dataChangeEvent: VxeTableEvents.DataChange<RowVO> = () => {
  console.log('data-change 数据列表发生改变')
}

const initRenderedEvent: VxeTableEvents.InitRendered<RowVO> = () => {
  console.log('init-rendered 数据列表被赋值并首次渲染完成')
}

const dataRenderedEvent: VxeTableEvents.DataRendered<RowVO> = () => {
  console.log('data-rendered 数据列表被赋值并渲染完成')
}
</script>
