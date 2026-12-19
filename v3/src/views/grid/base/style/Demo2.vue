<template>
  <div>
    <vxe-grid
      class="mygrid-style2"
      v-bind="gridOptions"
      @cell-click="cellClickEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps, VxeTableDefines } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {}

    return {
      gridOptions,
      selectRow: null as RowVO | null,
      selectColumn: null as VxeTableDefines.ColumnInfo<RowVO> | null
    }
  },
  methods: {
    cellClickEvent ({ row, column }) {
      this.selectRow = row
      this.selectColumn = column
    }
  },
  created () {
    this.gridOptions = {
      border: true,
      cellClassName: ({ row, column }) => {
        if (row === this.selectRow && column === this.selectColumn) {
          return 'col-orange'
        }
        return null
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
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
  }
})
</script>

<style lang="scss">
.mygrid-style2.vxe-grid .vxe-body--column.col-orange {
  background-color: #eecbb4;
  color: #fff;
}
</style>
