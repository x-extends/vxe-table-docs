<template>
  <div>
    <vxe-toolbar>
      <template #buttons>
        <vxe-button @click="toggleFixedColumn('group0', 'left')">切换第一列固定</vxe-button>
        <vxe-button @click="toggleFixedColumn('group1', 'left')">切换第二列固定</vxe-button>
        <vxe-button @click="toggleFixedColumn('group3', 'right')">切换第四列固定</vxe-button>
        <vxe-button @click="toggleFixedColumn('group4', 'right')">切换第五列固定</vxe-button>
      </template>
    </vxe-toolbar>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      columns: [
        {
          field: 'group0',
          title: '基本信息',
          children: [
            { type: 'seq', width: 70 },
            { field: 'name', title: '姓名', width: 180 }
          ]
        },
        {
          field: 'group1',
          title: '分类信息1',
          children: [
            { field: 'age', title: '年龄', width: 120 }
          ]
        },
        {
          field: 'group2',
          title: '更多信息',
          children: [
            { field: 'role', title: '岗位', width: 300 },
            { field: 'attr1', title: 'Attr1', width: 200 },
            {
              title: '详细信息',
              children: [
                { field: 'sex', title: '性别', width: 200 },
                { field: 'attr2', title: 'Attr2', width: 300 }
              ]
            }
          ]
        },
        {
          field: 'group3',
          title: '分类信息2',
          children: [
            { field: 'attr6', title: 'Attr6', width: 300 }
          ]
        },
        {
          field: 'group4',
          title: '额外信息',
          children: [
            { field: 'date3', title: '日期', width: 140 },
            { field: 'address', title: '地址', width: 200 }
          ]
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区 上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    toggleFixedColumn  (field: string, type: VxeColumnPropTypes.Fixed) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const column = $grid.getColumnByField(field)
        if (column) {
          $grid.setColumnFixed(column, column.fixed ? null : type)
        }
      }
    }
  }
})
</script>
