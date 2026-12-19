<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'
import type { VxeLinkProps } from 'vxe-pc-ui'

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
    const roleCellRender: VxeColumnPropTypes.CellRender<RowVO, VxeLinkProps> = {
      name: 'VxeLink',
      props: {
        href: 'https://vxeui.com?id={row.id}' // href 参数支持字符串模板，可以直接读取 {row,column} 变量
      }
    }

    const addressCellRender: VxeColumnPropTypes.CellRender<RowVO, VxeLinkProps> = {
      name: 'VxeLink',
      props: {
        href: 'https://vxeui.com?id={row.id}&name={row.name}',
        target: '_blank',
        status: 'error'
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'role', title: '岗位', width: 120, cellRender: roleCellRender },
        { field: 'address', title: '地址', width: 300, cellRender: addressCellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      roleCellRender,
      addressCellRender
    }
  }
})
</script>
