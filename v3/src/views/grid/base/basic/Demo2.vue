<template>
  <div>
    显示name<vxe-switch v-model="showName"></vxe-switch>
    显示address<vxe-switch v-model="showAddress"></vxe-switch>

    <vxe-grid :columns="tableColumn" :data="tableData"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridPropTypes } from 'vxe-table'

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
    const showName = true
    const showAddress = true

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
    ]

    return {
      showName,
      showAddress,
      tableData
    }
  },
  computed: {
    tableColumn () {
      const defCols: VxeGridPropTypes.Columns<RowVO> = [
        { type: 'seq', width: 70 },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ]
      if (this.showName) {
        defCols.splice(1, 0, { field: 'name', title: '姓名' })
      }
      if (this.showAddress) {
        defCols.push({ field: 'address', title: '地址' })
      }
      return defCols
    }
  }
})
</script>
