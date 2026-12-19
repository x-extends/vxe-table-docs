<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeWithRequired } from 'vxe-table'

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
    let spanFields: string[] = []

    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'columns'> = {
      border: true,
      virtualXConfig: {
        enabled: false
      },
      virtualYConfig: {
        enabled: false
      },
      spanMethod ({ column }) {
        if (spanFields.includes(column.field)) {
          if (spanFields[0] === column.field) {
            return { rowspan: 1, colspan: spanFields.length }
          }
          return { rowspan: 0, colspan: 0 }
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    spanFields = gridOptions.columns.slice(2, 4).map(item => item.field || '')

    return {
      gridOptions
    }
  }
})
</script>
