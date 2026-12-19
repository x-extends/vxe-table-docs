<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @scroll="scrollEvent">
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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 400 },
        { field: 'role', title: '岗位', minWidth: 300 },
        { field: 'sex', title: '性别', width: 200 },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'address', title: '地址', minWidth: 500 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 54, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 49, address: 'tyui' },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 46, address: 'asd' },
        { id: 10007, name: '王五7', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 46, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '开发工程师', sex: '女', age: 38, address: 'ghj' },
        { id: 100010, name: '李四10', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 100011, name: '张三1', role: '设计师', sex: '女', age: 39, address: '上海市浦东新区' },
        { id: 100012, name: '赵六12', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 100013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 100014, name: '李四14', role: '设计师', sex: '女', age: 46, address: '456' },
        { id: 100015, name: '王五15', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 100016, name: '赵六16', role: '产品经理', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 100017, name: '张三17', role: '开发工程师', sex: '男', age: 44, address: '上海市浦东新区' },
        { id: 100018, name: '李四18', role: '开发工程师', sex: '男', age: 32, address: 'test gh' },
        { id: 100019, name: '王五19', role: '开发工程师', sex: '男', age: 39, address: '上海市浦东新区' },
        { id: 100020, name: '赵六20', role: '产品经理', sex: '男', age: 46, address: '上海市浦东新区' },
        { id: 100020, name: '赵六20', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 100021, name: '张三21', role: '测试工程师', sex: '男', age: 42, address: '上海市浦东新区' },
        { id: 100022, name: '李四22', role: '开发工程师', sex: '男', age: 28, address: 'test hjk' },
        { id: 100023, name: '王五23', role: '产品经理', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 100024, name: '赵六24', role: '开发工程师', sex: '男', age: 28, address: 'test fdfg' },
        { id: 100025, name: '张三25', role: '产品经理', sex: '男', age: 28, address: 'test asd' },
        { id: 100026, name: '李四26', role: '测试工程师', sex: '男', age: 39, address: '上海市浦东新区' },
        { id: 100027, name: '王五27', role: '开发工程师', sex: '男', age: 28, address: 'test hjk' },
        { id: 100028, name: '赵六28', role: '测试工程师', sex: '男', age: 46, address: '上海市浦东新区' }
      ]
    }
    return {
      gridOptions
    }
  },
  methods: {
    scrollEvent ({ direction, isLeft, isRight, isTop, isBottom }) {
      console.log(`方向 ${direction}`)
      if (isLeft) {
        console.log('触碰到左侧')
      }
      if (isRight) {
        console.log('触碰到右侧')
      }
      if (isTop) {
        console.log('触碰到顶部')
      }
      if (isBottom) {
        console.log('触碰到底部')
      }
    }
  }
})
</script>
