<template>
  <div>
    <vxe-table
      border
      show-footer
      :data="tableData"
      :virtual-x-config="virtualXConfig"
      :column-config="columnConfig"
      :footer-data="footerData"
    >
      <vxe-column type="seq" width="80"></vxe-column>
      <vxe-column field="name" title="姓名" width="300"></vxe-column>
      <vxe-column field="age" title="年龄" width="auto"></vxe-column>
      <vxe-column field="sex" title="头部宽度 头部宽度 头部" width="auto"></vxe-column>
      <vxe-column field="address" title="地址" width="auto"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

const tableData = ref<RowVO[]>([
  { id: 10001, name: '张三1', role: 'Develop Develop Develop ', sex: '男', age: 28, address: '内容宽度' },
  { id: 10002, name: '李四2', role: 'Test Test Test Test Test Test Test', sex: '女', age: 22, address: '内容宽度 内容宽度 内容宽度 内容宽度 内容宽度 内容宽度' },
  { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '内容宽度 内容宽度 内容宽度 内容' }
])

const virtualXConfig = reactive<VxeTablePropTypes.VirtualXConfig>({
  enabled: false
})

const columnConfig = reactive<VxeTablePropTypes.ColumnConfig>({
  autoOptions: {
    isCalcHeader: false, // 不自适应计算列头宽度
    isCalcBody: true,
    isCalcFooter: true
  }
})

const footerData = ref<VxeTablePropTypes.FooterData>([
  { age: '999' }
])
</script>
