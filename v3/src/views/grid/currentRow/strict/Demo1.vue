<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @current-row-change="currentRowChangeEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  name: string
  role: string
  sex: string
  age: number
  content: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      height: 300,
      rowConfig: {
        isCurrent: true,
        isHover: true
      },
      currentRowConfig: {
        strict: false
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { name: '张三1', role: '开发工程师', sex: '男', age: 28, content: '上海市浦东新区' },
        { name: '李四2', role: '测试工程师', sex: '女', age: 41, content: '广州市天河区' },
        { name: '王五3', role: '产品经理', sex: '男', age: 32, content: '上海市浦东新区' },
        { name: '赵六4', role: '设计师', sex: '女', age: 24, content: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    currentRowChangeEvent ({ row, oldValue, newValue }) {
      console.log(`行选中事件 ${row.name} 旧：`, oldValue, '新：', newValue)
    }
  }
})
</script>
