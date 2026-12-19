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
      size: 'medium',
      columns: [
        { type: 'seq', width: 70 },
        { type: 'radio', width: 60 },
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名' },
        { field: 'age', title: '年龄', sortable: true },
        {
          field: 'sex',
          title: '性别',
          filters: [
            { value: '0', label: '女' },
            { value: '1', label: '男' }
          ]
        },
        {
          field: 'sex2',
          title: 'Sex2',
          sortable: true,
          filterMultiple: false,
          filters: [
            { value: '0', label: '女' },
            { value: '1', label: '男' }
          ]
        },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '开发工程师', sex: '女', age: 23, address: '广州市天河区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
