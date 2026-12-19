<template>
  <div>
    <vxe-button status="primary" @click="initRowHeight()">初始化设置行的高度</vxe-button>
    <vxe-button status="success" @click="getRowHeight()">获取已设置行的高度</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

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
      showOverflow: true,
      height: 500,
      rowConfig: {
        resizable: true,
        keyField: 'id'
      },
      headerCellConfig: {
        padding: true
      },
      cellConfig: {
        padding: false,
        height: 60,
        verticalAlign: 'top'
      },
      resizableConfig: {
        isDblclickAutoHeight: true
      },
      editConfig: {
        mode: 'cell',
        trigger: 'click'
      },
      columns: [
        { type: 'seq', width: 70, rowResize: true, verticalAlign: 'center', align: 'center' },
        { field: 'name', title: '姓名', rowResize: true, editRender: { name: 'textarea' } },
        { field: 'sex', title: '性别', rowResize: true, editRender: { name: 'textarea' } },
        { field: 'age', title: '年龄', rowResize: true, editRender: { name: 'textarea' } },
        { field: 'time', title: '时间', rowResize: true, editRender: { name: 'textarea' } },
        { field: 'address', title: '地址', rowResize: true, editRender: { name: 'textarea' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师 测试工程师 测试工程师 测试工程师 测试工程师 测试工程师', sex: '女', age: 22, address: '广州市天河区 广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10004, name: '赵六4 赵六4 赵六4 赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    initRowHeight () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setRowHeightConf({
          10001: 40,
          10002: 50,
          10003: 100,
          10004: 40
        })
      }
    },
    getRowHeight () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const rowHeightConfig = $grid.getRowHeightConf()
        console.log(rowHeightConfig)
      }
    }
  }
})
</script>
