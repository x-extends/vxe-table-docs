<template>
  <div>
    <vxe-grid v-bind="gridOptions" class="my-rdah-grid"></vxe-grid>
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
      height: 400,
      rowConfig: {
        resizable: true
      },
      resizableConfig: {
        isAllRowDrag: true,
        isDblclickAutoHeight: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'time', title: '时间' },
        { field: 'address', title: '地址', width: 300 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区 广州市天河区  广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' },
        { id: 10007, name: '王五7', role: '设计师', sex: '女', age: 24, address: '深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区 深圳市南山区' },
        { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>

<style lang="scss" scoped>
.my-rdah-grid {
  // 默认行高
  --vxe-ui-table-row-height-default: 60px;
}
</style>
