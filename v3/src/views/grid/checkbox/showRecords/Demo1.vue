<template>
  <div>
    <div>已选：{{ selectSize }} 行</div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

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
      height: 500,
      rowConfig: {
        keyField: 'id',
        isHover: true
      },
      checkboxConfig: {
        labelField: 'name',
        highlight: true
      },
      columns: [
        { type: 'checkbox', title: '姓名', width: 300 },
        { field: 'id', title: 'ID' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ]
    }

    const updateComp = 0

    return {
      updateComp,
      gridOptions
    }
  },
  computed: {
    selectSize () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (this.updateComp && $grid) {
        const selectRecords = $grid.getCheckboxRecords()
        return selectRecords.length
      }
      return 0
    }
  },
  mounted () {
    // 确保组件已被加载后才能调用 selectSize getCheckboxRecords 方法
    this.updateComp++
  }
})
</script>
