<template>
  <div>
    <vxe-grid class="reverse-table" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  col1: string
  col2: string
  col3: string
  col4: string
  col5: string
  col6: string
  col7: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 400,
      showHeader: false,
      columns: [
        { field: 'col1', width: 100 },
        { field: 'col2', minWidth: 160 },
        { field: 'col3', minWidth: 160 },
        { field: 'col4', minWidth: 160 },
        { field: 'col5', minWidth: 160 },
        { field: 'col6', minWidth: 160 },
        { field: 'col7', minWidth: 160 }
      ],
      data: [
        { col1: 'Name', col2: '张三1', col3: '李四2', col4: '王五3', col5: '赵六4', col6: '张三5', col7: '李四6' },
        { col1: 'Role', col2: '开发工程师', col3: '产品经理', col4: '设计师', col5: '测试工程师', col6: '设计师', col7: '开发工程师' },
        { col1: 'Sex', col2: '男', col3: '女', col4: '男', col5: '女', col6: '男', col7: '女' },
        { col1: 'Age', col2: '28', col3: '18', col4: '22', col5: '30', col6: '26', col7: '34' },
        { col1: 'Rate', col2: '1', col3: '4', col4: '5', col5: '2', col6: '0', col7: '4' },
        { col1: 'Date', col2: '2024-11-01', col3: '2024-01-19', col4: '2022-09-01', col5: '2024-01-01', col6: '2024-10-09', col7: '2024-12-20' },
        { col1: 'Address', col2: '深圳市南山区', col3: '广州市天河区', col4: '上海市浦东新区 广州市天河区 上海市浦东新区 广州市天河区', col5: '深圳市南山区', col6: '上海市浦东新区', col7: '广州市天河区' },
        { col1: 'UpdateTime', col2: '2024-08-01', col3: '2023-06-18', col4: '2022-11-11', col5: '2024-11-15', col6: '2024-11-05', col7: '2024-11-28' },
        { col1: 'CreateTime', col2: '2026-11-03', col3: '2024-05-01', col4: '2024-11-22', col5: '2023-05-09', col6: '2024-11-25', col7: '2025-11-07' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>

<style lang="scss">
.reverse-table .vxe-body--row .vxe-body--column:first-child {
  background-color: #f8f8f9;
}
</style>
