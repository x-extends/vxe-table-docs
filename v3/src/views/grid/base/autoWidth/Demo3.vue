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
      showFooter: true,
      virtualXConfig: {
        enabled: false
      },
      columnConfig: {
        autoOptions: {
          isCalcHeader: false, // 不自适应计算列头宽度
          isCalcBody: true,
          isCalcFooter: true
        }
      },
      columns: [
        { type: 'seq', width: '80' },
        { field: 'name', title: '姓名', width: 300 },
        { field: 'age', title: '年龄', width: 'auto' },
        { field: 'sex', title: '头部宽度 头部宽度 头部', width: 'auto' },
        { field: 'address', title: '地址', width: 'auto' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师 开发工程师 开发工程师 ', sex: '男', age: 28, address: '内容宽度' },
        { id: 10002, name: '李四2', role: '测试工程师 测试工程师 测试工程师 测试工程师 测试工程师 测试工程师 测试工程师', sex: '女', age: 22, address: '内容宽度 内容宽度 内容宽度 内容宽度 内容宽度 内容宽度' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '内容宽度 内容宽度 内容宽度 内容' }
      ],
      footerData: [
        { age: '9999999' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
