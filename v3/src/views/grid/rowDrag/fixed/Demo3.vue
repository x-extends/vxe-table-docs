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
        drag: true
      },
      columnConfig: {
        resizable: true
      },
      columns: [
        { type: 'seq', width: 80, fixed: 'left' },
        { field: 'name', title: '姓名', fixed: 'left', width: 160 },
        { field: 'role', title: '岗位', width: 460 },
        {
          title: '分组1',
          children: [
            { field: 'sex', title: '性别', width: 100 },
            { field: 'age', title: '年龄', width: 440 }
          ]
        },
        {
          title: '分组1',
          children: [
            { field: 'attr1', title: 'Attr1', minWidth: 440 },
            { field: 'attr2', title: 'Attr2', minWidth: 240 },
            { field: 'attr3', title: 'Attr3', minWidth: 340 }
          ]
        },
        { field: 'attr4', title: 'Attr4', minWidth: 540 },
        { field: 'address', title: '地址', fixed: 'right', minWidth: 200, dragSort: true }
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
