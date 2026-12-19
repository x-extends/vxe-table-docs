<template>
  <div>
    <vxe-radio-group v-model="gridOptions.height">
      <vxe-radio-button checked-value="200" content="高度200"></vxe-radio-button>
      <vxe-radio-button checked-value="" content="不设置高度"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-radio-group v-model="customConfig.popupOptions.mode">
      <vxe-radio-button checked-value="inside" content="内部"></vxe-radio-button>
      <vxe-radio-button checked-value="outside" content="外部"></vxe-radio-button>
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
    const customConfig: VxeTablePropTypes.CustomConfig<RowVO> & Required<Pick<VxeTablePropTypes.CustomConfig, 'popupOptions'>> = {
      popupOptions: {
        mode: 'inside'
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: '',
      rowConfig: {
        keyField: 'id'
      },
      columnConfig: {
        resizable: true
      },
      customConfig,
      toolbarConfig: {
        custom: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'attr1', title: 'Attr1' },
        { field: 'attr2', title: 'Attr2' },
        { field: 'attr3', title: 'Attr3' },
        { field: 'attr4', title: 'Attr4' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      customConfig
    }
  }
})
</script>
