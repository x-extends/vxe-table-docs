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
      immediate: true,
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
      columnDragConfig: {
        isPeerDrag: true,
        isCrossDrag: true
      },
      columns: [
        { field: 'seq', type: 'seq', width: 90 },
        { field: 'name', title: '姓名' },
        {
          title: '分组1',
          field: 'group1',
          children: [
            { field: 'nickname', title: '昵称' },
            { field: 'role', title: '岗位' }
          ]
        },
        {
          title: '分组3',
          field: 'group3',
          children: [
            { field: 'sex', title: '性别' },
            { field: 'attr1', title: 'Attr1' },
            {
              title: '分组4',
              field: 'group4',
              children: [
                { field: 'age', title: '年龄' },
                { field: 'attr4', title: 'Attr4' },
                { field: 'attr8', title: 'Attr8' }
              ]
            }
          ]
        },
        { field: 'address', title: '地址' }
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
