<template>
  <div>
    <vxe-button @click="setMerge1">设置合并1</vxe-button>
    <vxe-button @click="setMerge2">设置合并2</vxe-button>

    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      height: 400,
      mergeFooterItems: [
        { row: 0, col: 1, rowspan: 1, colspan: 3 },
        { row: 1, col: 3, rowspan: 1, colspan: 2 }
      ],
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'rate', title: '费率', footerAlign: 'center' },
        { field: 'age', title: '年龄', footerAlign: 'center' }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '平均', name: '合并了', role: '33', rate: '56' },
        { seq: '和值', name: 'aa', role: 'bb', rate: '合并了' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    setMerge1 () {
      this.gridOptions.mergeFooterItems = [
        { row: 0, col: 2, rowspan: 1, colspan: 2 }
      ]
    },
    setMerge2 () {
      this.gridOptions.mergeFooterItems = [
        { row: 0, col: 1, rowspan: 1, colspan: 3 },
        { row: 1, col: 3, rowspan: 1, colspan: 2 }
      ]
    }
  }
})
</script>
