<template>
  <div>
    <vxe-button @click="setMerge1">设置合并1</vxe-button>
    <vxe-button @click="setMerge2">设置合并2</vxe-button>
    <vxe-button status="success" @click="saveMergeData">获取合并规则</vxe-button>

    <vxe-grid  ref="gridRef" v-bind="gridOptions"></vxe-grid>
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
  attr3: number
  attr4: number
  attr5: number
  attr6: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showCustomHeader: true,
      height: 400,
      mergeHeaderCells: [
        { row: 0, col: 0, rowspan: 2, colspan: 1 },
        { row: 0, col: 1, rowspan: 2, colspan: 1 },
        { row: 0, col: 2, rowspan: 1, colspan: 2 },
        { row: 0, col: 4, rowspan: 1, colspan: 2 },
        { row: 1, col: 6, rowspan: 1, colspan: 2 },
        { row: 0, col: 8, rowspan: 2, colspan: 1 }
      ],
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        {
          title: '分组1',
          field: 'group1',
          headerAlign: 'center',
          children: [
            { field: 'sex', title: '性别' },
            { field: 'age', title: '年龄' }
          ]
        },
        {
          field: 'group3',
          title: '分组3',
          headerAlign: 'center',
          children: [
            { field: 'attr5', title: 'Attr5' },
            { field: 'attr6', title: 'Attr6' }
          ]
        },
        {
          field: 'group6',
          title: 'Attr3',
          children: [
            { field: 'attr3', title: '分组8', headerAlign: 'center' }
          ]
        },
        {
          field: 'group8',
          title: 'Attr4',
          children: [
            { field: 'attr4', title: 'Attr4' }
          ]
        },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 46, attr3: 22, attr4: 100, attr5: 66, attr6: 86, address: '广州市天河区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '深圳市南山区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 0, attr3: 22, attr4: 0, attr5: 0, attr6: 0, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '深圳市南山区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '男', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' },
        { id: 10007, name: '王五7', role: '设计师', sex: '女', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' },
        { id: 10008, name: '赵六8', role: '测试工程师', sex: '男', age: 0, attr3: 0, attr4: 0, attr5: 0, attr6: 0, address: '广州市天河区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    setMerge1 () {
      this.gridOptions.mergeHeaderCells = [
        { row: 0, col: 0, rowspan: 2, colspan: 1 },
        { row: 0, col: 1, rowspan: 2, colspan: 1 },
        { row: 0, col: 2, rowspan: 1, colspan: 2 },
        { row: 0, col: 4, rowspan: 1, colspan: 2 },
        { row: 1, col: 6, rowspan: 1, colspan: 2 },
        { row: 0, col: 8, rowspan: 2, colspan: 1 }
      ]
    },
    setMerge2 () {
      this.gridOptions.mergeHeaderCells = [
        { row: 0, col: 0, rowspan: 2, colspan: 1 },
        { row: 0, col: 1, rowspan: 2, colspan: 1 },
        { row: 0, col: 2, rowspan: 1, colspan: 4 },
        { row: 1, col: 6, rowspan: 1, colspan: 3 }
      ]
    },
    saveMergeData () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const mergeList = $grid.getMergeHeaderCells()
        console.log(mergeList)
      }
    }
  }
})
</script>
