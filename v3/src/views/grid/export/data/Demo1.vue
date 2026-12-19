<template>
  <div>
    <vxe-button @click="exportEvent">自定义导出</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  no1: string
  no2: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      exportConfig: {},
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'no1', title: 'NO1' },
        { field: 'no2', title: 'NO2 String', cellType: 'string' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', no1: '028', no2: '028' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', no1: '220', no2: '220' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', no1: '003200', no2: '003200' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', no1: '02040', no2: '02040' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    exportEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      const list = [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, address: '广州市天河区' },
        { id: 10007, name: '王五7', role: '开发工程师', sex: '男', age: 40, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', age: 43, address: '广州市天河区' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 39, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区' }
      ]
      if ($grid) {
        $grid.exportData({
          type: 'csv',
          data: list
        })
      }
    }
  }
})
</script>
