<template>
  <div>
    <vxe-button @click="iconEvent">显示/隐藏</vxe-button>
    <vxe-table
      :expand-config="expandConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column type="expand" width="60">
        <template #content="{ row }">
          <div>Name：{{ row.name }}</div>
          <div>Role：{{ row.role }}</div>
          <div>Age：{{ row.age }}</div>
          <div>Sex：{{ row.sex }}</div>
          <div>Address：{{ row.address }}</div>
        </template>
      </vxe-column>
      <vxe-column field="name" title="姓名" minWidth="400"></vxe-column>
      <vxe-column field="role" title="岗位" minWidth="300"></vxe-column>
      <vxe-column field="sex" title="性别" minWidth="200"></vxe-column>
      <vxe-column field="age" title="年龄" minWidth="200"></vxe-column>
      <vxe-column field="address" title="地址" minWidth="200"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const expandConfig: VxeTablePropTypes.ExpandConfig<RowVO> = {
      showIcon: true,
      iconOpen: 'vxe-icon-square-minus',
      iconClose: 'vxe-icon-square-plus'
    }

    return {
      tableData,
      expandConfig
    }
  },
  methods: {
    iconEvent  () {
      this.expandConfig.showIcon = !this.expandConfig.showIcon
    }
  }
})
</script>
