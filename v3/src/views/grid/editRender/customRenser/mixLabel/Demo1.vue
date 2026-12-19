<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import { VxeGridProps, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

const rendererConfig: VxeTablePropTypes.RendererConfig = {
  // 定义一个输入框渲染器
  myInput: {
    // 激活编辑时是否自动聚焦
    tableAutoFocus: true,
    // 可编辑激活模板
    renderTableEdit (h, renderOpts, renderParams) {
      const { props = {} } = renderOpts
      const { row, column } = renderParams
      return <vxe-input v-model={row[column.field]} clearable={props.clearable} />
    },
    // 可编辑显示模板
    renderTableCell (h, renderOpts, renderParams) {
      const { row, column } = renderParams
      return <span>{ row[column.field] }</span>
    }
  },
  // 定义一个看染器1
  myLabel1: {
    // 默认显示模板
    renderTableDefault (h, renderOpts, renderParams) {
      const { row, column } = renderParams
      const cellValue = row[column.field]
      return <span style="color: red;">{ cellValue }</span>
    }
  },
  // 定义一个看染器2
  myLabel2: {
    // 默认显示模板
    renderTableDefault (h, renderOpts, renderParams) {
      const { row, column } = renderParams
      const cellValue = row[column.field]
      return <span style="color: blue;">{ cellValue }</span>
    }
  }
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rendererConfig,
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'name', title: '姓名', editRender: { name: 'myInput' } },
        { field: 'sex', title: '性别', editRender: { name: 'myInput', props: { clearable: true } } },
        { field: 'age', title: '年龄', editRender: { name: 'myInput', props: { clearable: true } }, cellRender: { name: 'myLabel1' } },
        { field: 'address', title: '地址', editRender: { name: 'myInput' }, cellRender: { name: 'myLabel2' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: 'x1111', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
