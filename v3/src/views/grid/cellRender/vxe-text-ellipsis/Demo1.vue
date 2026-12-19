<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'
import type { VxeTextEllipsisProps } from 'vxe-pc-ui'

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
    const addressCellRender: VxeColumnPropTypes.CellRender<RowVO, VxeTextEllipsisProps> = {
      name: 'VxeTextEllipsis',
      props: {
        lineClamp: 3
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 500,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别', width: 100 },
        { field: 'address', title: '多行文本溢出省略', width: 400, cellRender: addressCellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '这是一个多行的文本溢出省略组件，用于实现多行文本溢出省略，这将非常有用，如果没有超出，则显示全部文本，如超出指定行数之后，文字会被会自动截断，并且会出现省略，后面文字会被隐藏将不会被显示出来。' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '这是一个多行的文本溢出省略组件' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '这是一个多行的文本溢出省略组件，用于实现多行文本溢出省略' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '这是一个多行的文本溢出省略组件，用于实现多行文本溢出省略，这将非常有用，如果没有超出，则显示全部文本，如超出指定行数之后，文字会被会自动截断，并且会出现省略，后面文字会被隐藏将不会被显示出来。' },
        { id: 10005, name: '张三5', role: '设计师', sex: '女', age: 42, address: '这是一个多行的文本溢出省略组件' },
        { id: 10006, name: '李四6', role: '产品经理', sex: '女', age: 36, address: '这是一个多行的文本溢出省略组件' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '女', age: 39, address: '这是一个多行的文本溢出省略组件，用于实现多行文本溢出省略，这将非常有用，如果没有超出，则显示全部文本，如超出指定行数之后，文字会被会自动截断，并且会出现省略，后面文字会被隐藏将不会被显示出来。' },
        { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 56, address: '这是一个多行的文本溢出省略组件' }
      ]
    }

    return {
      gridOptions,
      addressCellRender
    }
  }
})
</script>
