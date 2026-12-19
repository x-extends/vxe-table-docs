<template>
  <div>
    <vxe-radio-group v-model="customConfig.mode">
      <vxe-radio-button checked-value="" content="默认"></vxe-radio-button>
      <vxe-radio-button checked-value="modal" content="弹窗"></vxe-radio-button>
      <vxe-radio-button checked-value="drawer" content="抽屉"></vxe-radio-button>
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
    const customConfig: VxeTablePropTypes.CustomConfig<RowVO> = {
      mode: '',
      allowVisible: false,
      allowFixed: false,
      allowResizable: false,
      allowSort: true,
      allowAlign: false,
      allowHeaderAlign: false,
      allowFooterAlign: false
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      rowConfig: {
        keyField: 'id'
      },
      columnConfig: {
        resizable: true
      },
      toolbarConfig: {
        custom: true
      },
      customConfig,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'role', title: '岗位', width: 180 },
        { field: 'sex', title: '性别', width: 120 },
        { field: 'age', title: '年龄', width: 120 },
        { field: 'attr1', title: 'Attr1', width: 100 },
        { field: 'attr2', title: 'Attr2', width: 140 },
        { field: 'attr3', title: 'Attr3', width: 120 },
        { field: 'attr4', title: 'Attr4', width: 160 },
        { field: 'attr5', title: 'Attr5', width: 140 },
        { field: 'attr6', title: 'Attr6', width: 150 },
        { field: 'attr7', title: 'Attr7', width: 180 },
        { field: 'attr8', title: 'Attr8', width: 220 },
        { field: 'attr9', title: 'Attr9', width: 160 },
        { field: 'address', title: '地址', minWidth: 200 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      customConfig
    }
  }
})
</script>
