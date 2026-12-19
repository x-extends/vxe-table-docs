<template>
  <div>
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
      border: true,
      rowConfig: {
        keyField: 'id'
      },
      columnConfig: {
        resizable: true
      },
      toolbarConfig: {
        custom: true
      },
      customConfig: {
        mode: 'modal',
        allowVisible: false,
        allowFixed: true,
        allowResizable: false,
        allowSort: false,
        allowAlign: false,
        allowHeaderAlign: false,
        allowFooterAlign: false
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'sex', title: '性别', minWidth: 160 },
        { field: 'age', title: '年龄', minWidth: 140 },
        { field: 'attr1', title: 'Attr1', minWidth: 180 },
        { field: 'attr2', title: 'Attr2', minWidth: 200 },
        { field: 'attr3', title: 'Attr3', minWidth: 300 },
        { field: 'attr4', title: 'Attr4', minWidth: 140 },
        { field: 'address', title: '地址', minWidth: 200 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
