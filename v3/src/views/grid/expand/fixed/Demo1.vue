<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #expand_content="{ row }">
        <div>Name：{{ row.name }}</div>
        <div>Role：{{ row.role }}</div>
        <div>Age：{{ row.age }}</div>
        <div>Sex：{{ row.sex }}</div>
        <div>Address：{{ row.address }}</div>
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
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      height: 400,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70, fixed: 'left' },
        { type: 'expand', width: 60, fixed: 'left', slots: { content: 'expand_content' } },
        { field: 'name', title: '姓名', minWidth: 500 },
        { field: 'role', title: '岗位', minWidth: 300 },
        { field: 'sex', title: '性别', minWidth: 200 },
        { field: 'age', title: '年龄', minWidth: 300 },
        { field: 'attr1', title: 'Attr1', minWidth: 200 },
        { field: 'attr2', title: 'Attr2', minWidth: 300 },
        { field: 'attr3', title: 'Attr3', minWidth: 400 },
        { field: 'address', title: '地址', fixed: 'right', minWidth: 200 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区 上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 48, address: '上海市浦东新区 上海市浦东新区' },
        { id: 10005, name: '张三5', role: '设计师', sex: '女', age: 52, address: '广州市天河区 广州市天河区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '男', age: 57, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '产品经理', sex: '男', age: 24, address: '广州市天河区' },
        { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 42, address: '上海市浦东新区 上海市浦东新区' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '女', age: 36, address: '上海市浦东新区 上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
