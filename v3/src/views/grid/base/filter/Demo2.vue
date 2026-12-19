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
      height: 400,
      columns: [
        { field: 'id', title: 'ID', width: 100 },
        { field: 'name', title: '姓名', minWidth: 400 },
        {
          title: '分组1',
          children: [
            {
              field: 'sex',
              title: '性别',
              minWidth: 200,
              filterMultiple: false,
              filters: [
                { label: '男', value: '男' },
                { label: '女', value: '女' }
              ]
            },
            {
              field: 'age',
              title: '年龄',
              minWidth: 200,
              filters: [
                { label: '28', value: 28 },
                { label: '22', value: 22, checked: true },
                { label: '38', value: 38 }
              ]
            }
          ]
        },
        { field: 'attr1', title: 'Attr1', minWidth: 400 },
        { field: 'time', title: '时间', width: 300 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
