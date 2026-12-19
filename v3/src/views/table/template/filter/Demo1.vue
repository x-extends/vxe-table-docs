<template>
  <div>
    <vxe-table ref="tableRef" border :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" width="160"></vxe-column>
      <vxe-column field="sex" title="性别" :filters="sexOptions" :filter-method="sexFilterMethod">
        <template #filter="{ column }">
          <input class="my-filter" type="type" v-model="option.data" v-for="(option, index) in column.filters" :key="index" @input="changeFilterEvent(option)">
        </template>
      </vxe-column>
      <vxe-column field="num" title="Number"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string,
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '深圳市南山区' }
    ]

    const sexOptions = [
      { data: '' }
    ]

    const sexFilterMethod: VxeColumnPropTypes.FilterMethod = ({ option, cellValue }) => {
      return option.data === cellValue
    }

    return {
      tableData,
      sexOptions,
      sexFilterMethod
    }
  },
  methods: {
    changeFilterEvent (option: any) {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        $table.updateFilterOptionStatus(option, !!option.data)
      }
    }
  }
})
</script>
