<template>
  <div>
    <vxe-radio-group v-model="cellConfig.verticalAlign">
      <vxe-radio-button checked-value="top" content="顶部"></vxe-radio-button>
      <vxe-radio-button checked-value="center" content="居中"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeTablePropTypes } from 'vxe-table'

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
    const cellConfig: VxeTablePropTypes.CellConfig = {
      height: 60,
      verticalAlign: 'top'
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      cellConfig,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq' },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '产品经理', sex: '男', age: 44, address: '广州市天河区' },
        { id: 10005, name: '张三5', role: '产品经理', sex: '男', age: 56, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '产品经理', sex: '男', age: 38, address: '广州市天河区' }
      ]
    }

    return {
      gridOptions,
      cellConfig
    }
  }
})
</script>
