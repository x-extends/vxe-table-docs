<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #sumDefault="{ row }">
        <span>￥{{ sumRowNum(row) }}</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  age: number
  num1: number
  num2: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 400,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 60 },
        {
          title: '统计信息',
          children: [
            { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
            { field: 'num1', title: 'Num1', editRender: { name: 'VxeNumberInput' } },
            { field: 'num2', title: 'Num2', editRender: { name: 'VxeNumberInput' } },
            { field: 'sum', title: '合计', slots: { default: 'sumDefault' } }
          ]
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', age: 10, num1: 28, num2: 5, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', age: 34, num1: 22, num2: 4, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', age: 56, num1: 32, num2: 3, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', age: 45, num1: 24, num2: 1, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '产品经理', age: 56, num1: 32, num2: 4, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', age: 45, num1: 24, num2: 1, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    sumRowNum (row: RowVO) {
      return row.num1 + row.num2
    }
  }
})
</script>
