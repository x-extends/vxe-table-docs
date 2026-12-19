<template>
  <div>
    <vxe-grid class="mygrid-style1" v-bind="gridOptions"></vxe-grid>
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
      headerCellClassName ({ column }) {
        if (column.field === 'name') {
          return 'col-blue'
        }
        return null
      },
      rowClassName ({ rowIndex }) {
        if ([2, 3, 5].includes(rowIndex)) {
          return 'row-green'
        }
        return null
      },
      cellClassName ({ row, column }) {
        if (column.field === 'sex') {
          if (row.sex >= '1') {
            return 'col-red'
          } else if (row.age === 26) {
            return 'col-orange'
          }
        }
        return null
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        {
          field: 'age',
          title: '年龄',
          headerClassName () {
            return 'col-orange'
          }
        },
        { field: 'attr1', title: 'Attr1' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>

<style lang="scss">
.mygrid-style1.vxe-grid .vxe-body--row.row-green {
  background-color: #187;
  color: #fff;
}
.mygrid-style1.vxe-grid .vxe-header--column.col-blue {
  background-color: #2db7f5;
  color: #fff;
}
.mygrid-style1.vxe-grid .vxe-header--column.col-orange {
  background-color: orange;
  color: #fff;
}
.mygrid-style1.vxe-grid .vxe-body--column.col-red {
  background-color: red;
  color: #fff;
}
</style>
