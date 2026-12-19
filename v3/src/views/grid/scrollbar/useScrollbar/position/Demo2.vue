<template>
  <div>
    X：<vxe-radio-group v-model="scrollbarConfig.xConfig.position">
      <vxe-radio-button checked-value="top" content="top"></vxe-radio-button>
      <vxe-radio-button checked-value="bottom" content="bottom"></vxe-radio-button>
    </vxe-radio-group>
    Y：<vxe-radio-group v-model="scrollbarConfig.yConfig.position">
      <vxe-radio-button checked-value="left" content="left"></vxe-radio-button>
      <vxe-radio-button checked-value="right" content="right"></vxe-radio-button>
    </vxe-radio-group>
    边距：<vxe-switch v-model="scrollbarConfig.padding"></vxe-switch>

    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps, VxeTablePropTypes, VxeWithRequired } from 'vxe-table'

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
    const scrollbarConfig: VxeWithRequired<VxeTablePropTypes.ScrollbarConfig, 'xConfig' | 'yConfig'> = {
      padding: false,
      xConfig: {
        position: 'top'
      },
      yConfig: {
        position: 'left'
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 300,
      showFooter: true,
      useScrollbar: true,
      scrollbarConfig,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300 },
        { field: 'sex', title: '性别', minWidth: 200 },
        { field: 'age', title: '年龄', minWidth: 200 },
        { field: 'address', title: '地址', minWidth: 400 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 24, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '产品经理', sex: '男', age: 19, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '男', age: 18, address: '广州市天河区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '男', age: 32, address: '广州市天河区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '女', age: 22, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 32, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '开发工程师', sex: '女', age: 44, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 39, address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', name: '222', age: '555', attr2: '555', role: '111' }
      ]
    }

    return {
      gridOptions,
      scrollbarConfig
    }
  }
})
</script>
