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
      round: true,
      height: 300,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 400 },
        { field: 'role', title: '岗位', width: 360 },
        { field: 'sex', title: '性别', width: 200 },
        { field: 'age', title: '年龄', width: 280 },
        { field: 'attr1', title: 'Attr1', width: 420 },
        { field: 'attr2', title: 'Attr2', width: 380 },
        { field: 'address', title: '地址', width: 300 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 22, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 49, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 52, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '产品经理', sex: '男', age: 39, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '测试工程师', sex: '女', age: 35, address: '广州市天河区' },
        { id: 10009, name: '张三9', role: '开发工程师', sex: '男', age: 45, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '测试工程师', sex: '女', age: 24, address: '广州市天河区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
