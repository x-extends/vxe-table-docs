<template>
  <div>
    <vxe-button @click="printEvent">打印每页26条</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      height="500"
      :data="tableData"
    >
      <vxe-column field="id" title="ID" width="60"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import { VxeUI, VxeTableInstance } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  age: number
  sex: string
  address: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

const list: RowVO[] = []
for (let i = 0; i < 100; i++) {
  list.push({
    id: 10001 + i,
    name: '张三1',
    role: '开发工程师',
    age: 66,
    sex: '男',
    address: '上海市浦东新区'
  })
}

const tableData = ref(list)

const printEvent = () => {
  const $table = tableRef.value
  if ($table) {
    // 分割每页26条
    Promise.all(
      XEUtils.chunk(tableData.value, 26).map(pageData => {
        return $table.getPrintHtml({
          data: pageData
        }).then(({ html }) => {
          return {
            bodyHtml: html
          }
        })
      })
    ).then(pageBreaks => {
      VxeUI.print({
        title: '分页打印表格',
        showPageNumber: true,
        pageBreaks
      })
    })
  }
}
</script>
