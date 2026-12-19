<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        {
          field: 'role',
          title: '岗位',
          slots: {
            default: ({ row }) => {
              return <vxe-input v-model={row.role}></vxe-input>
            }
          }
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师' },
        { id: 10002, name: '李四2', role: '测试工程师' },
        { id: 10003, name: '王五3', role: '产品经理' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
