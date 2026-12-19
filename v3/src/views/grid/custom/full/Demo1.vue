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
  attr1: string
  attr2: string
  attr3: string
  attr4: string
  attr5: string
  attr6: string
  address: string
}

export default Vue.extend({
  data () {
    const customConfig: VxeTablePropTypes.CustomConfig<RowVO> = {
      mode: 'modal',
      allowVisible: true,
      allowFixed: true,
      allowResizable: true,
      allowSort: true,
      allowAlign: true,
      allowHeaderAlign: true,
      allowFooterAlign: true,
      showSortMoveButton: true,
      showSortPutButton: true,
      popupOptions: {
        minWidth: 400,
        maxWidth: 600
      },
      modalOptions: {
        width: 1200
      },
      drawerOptions: {
        width: 1200
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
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
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300 },
        { field: 'role', title: '岗位', width: 140 },
        { field: 'sex', title: '性别', width: 200 },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'attr1', title: 'Attr1', width: 150 },
        { field: 'attr2', title: 'Attr2', width: 200 },
        { field: 'attr3', title: 'Attr3', width: 250 },
        { field: 'attr4', title: 'Attr3', width: 300 },
        { field: 'attr5', title: 'Attr5', width: 160 },
        { field: 'attr6', title: 'Attr6', width: 260 },
        { field: 'address', title: '地址', width: 180 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, attr1: '11', attr2: '12', attr3: '13', attr4: '14', attr5: '15', attr6: '16', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, attr1: '21', attr2: '22', attr3: '23', attr4: '24', attr5: '25', attr6: '26', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, attr1: '31', attr2: '32', attr3: '33', attr4: '34', attr5: '35', attr6: '36', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, attr1: '41', attr2: '42', attr3: '43', attr4: '44', attr5: '45', attr6: '46', address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', name: 23, sex: 565, age: 99 }
      ]
    }

    return {
      gridOptions,
      customConfig
    }
  }
})
</script>
