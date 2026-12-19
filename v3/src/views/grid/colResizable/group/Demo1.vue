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
          children: [
            { type: 'seq', width: 70 },
            { field: 'name', title: '姓名' }
          ]
        },
        {
          title: '更多信息',
          children: [
            { field: 'role', title: '岗位' },
            { field: 'age', title: '年龄' },
            {
              title: '详细信息',
              children: [
                { field: 'sex', title: '性别' },
                { field: 'date', title: '日期', width: 140, showOverflow: true }
              ]
            },
            { field: 'address', title: '地址', width: 200, showOverflow: true }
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
