<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #form>
        <vxe-notice-bar loop direction="right" style="background: dodgerblue;">自定义表单区域</vxe-notice-bar>
      </template>

      <template #toolbarButtons>
        <vxe-notice-bar loop direction="left" style="background: cadetblue;width: 100%;">自定义工具栏左侧</vxe-notice-bar>
      </template>

      <template #toolbarTools>
        <vxe-notice-bar loop direction="right" style="background: orange;">自定义工具栏右侧</vxe-notice-bar>
      </template>

      <template #top>
        <vxe-notice-bar loop direction="right" content="自定义顶部区域" style="background: green;color: #fff;"></vxe-notice-bar>
      </template>

      <template #left>
        <div style="background: orchid;width: 140px;height: 100%;">自定义表格左边区域</div>
      </template>

      <template #right>
        <div style="background: bisque;width: 140px;height: 100%;">自定义表格右边区域</div>
      </template>

      <template #bottom>
        <vxe-notice-bar loop direction="right" content="自定义底部区域" style="background: palegreen;"></vxe-notice-bar>
      </template>

      <template #asideLeft>
        <div style="background: darkcyan;width: 140px;height: 100%;">自定义左侧区域</div>
      </template>

      <template #asideRight>
        <div style="background: aqua;width: 140px;height: 100%;">自定义右侧区域</div>
      </template>

      <template #pager>
        <vxe-notice-bar loop direction="left" style="background: red;">自定义分页区域</vxe-notice-bar>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      showOverflow: true,
      customConfig: {
        mode: 'drawer'
      },
      toolbarConfig: {
        custom: true,
        zoom: true,
        slots: {
          buttons: 'toolbarButtons',
          tools: 'toolbarTools'
        }
      },
      layouts: [
        ['Top', 'Form'],
        ['Toolbar', 'Pager', 'Table'],
        ['Bottom']
      ],
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '产品经理', sex: '0', age: 39, num: 43, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '产品经理', sex: '0', age: 46, num: 12, address: '广州市天河区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
