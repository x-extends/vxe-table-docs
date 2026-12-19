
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
      columns: [
        {
          title: '基本信息',
          fixed: 'left',
          children: [
            { type: 'seq', width: 70, fixed: 'left' },
            { field: 'name', title: '姓名', width: 100, fixed: 'left' }
          ]
        },
        {
          title: '更多信息',
          children: [
            { field: 'role', title: '岗位', width: 300 },
            { field: 'attr1', title: 'Attr1', width: 300 },
            {
              title: '详细信息',
              children: [
                { field: 'sex', title: '性别', width: 300 },
                { field: 'date', title: '日期', width: 400 },
                { field: 'attr2', title: 'Attr2', width: 180 },
                { field: 'attr3', title: 'Attr3', width: 200 },
                { field: 'attr4', title: 'Attr4', width: 300 }
              ]
            }
          ]
        },
        {
          title: '其他信息',
          fixed: 'right',
          children: [
            { field: 'age', title: '年龄', width: 100, fixed: 'right' },
            { field: 'address', title: '地址', width: 100, fixed: 'right', showOverflow: true }
          ]
        }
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
