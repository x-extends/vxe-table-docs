<template>
  <div>
    <vxe-button @click="exportEvent">直接导出 CSV 文件</vxe-button>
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
  age: number
  no1: string
  no2: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      showFooter: true,
      exportConfig: {},
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        {
          field: 'age',
          title: '年龄',
          formatter ({ cellValue }) {
            return `内容：${cellValue}`
          },
          footerFormatter ({ itemValue }) {
            return `尾部：${itemValue}`
          }
        },
        { field: 'no1', title: 'NO1' },
        { field: 'no2', title: 'NO2 String', cellType: 'string' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, no1: '028', no2: '028' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 32, no1: '220', no2: '220' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 44, no1: '003200', no2: '003200' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 36, no1: '02040', no2: '02040' }
      ],
      footerData: [
        { seq: '合计', sex: '666', age: '999' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    exportEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.exportData({
          type: 'csv'
        })
      }
    }
  }
})
</script>
