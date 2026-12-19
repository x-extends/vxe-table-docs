<template>
  <div>
    <vxe-button @click="printEvent">同时打印2张表</vxe-button>

    <vxe-grid ref="grid1Ref" v-bind="grid1Options"></vxe-grid>
    <vxe-grid ref="grid2Ref" v-bind="grid2Options"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  age: number
  sex: string
  address: string
}

export default Vue.extend({
  data () {
    const grid1Options: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      height: 300,
      columns: [
        { field: 'id', title: 'ID', width: 60 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ],
      footerData: [
        { id: '合计', name: '666', sex: '999', address: '888' }
      ]
    }

    const grid2Options: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      height: 300,
      columns: [
        { field: 'id', title: 'ID', width: 60 },
        { field: 'role', title: '岗位' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '产品经理', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 38, address: '上海市浦东新区' }
      ],
      footerData: [
        { id: '合计', role: '555', age: '999' },
        { id: '平均', role: '555', age: '333' }
      ]
    }

    return {
      grid1Options,
      grid2Options
    }
  },
  methods: {
    async printEvent () {
      const $grid1 = this.$refs.grid1Ref as VxeGridInstance<RowVO>
      const $grid2 = this.$refs.grid2Ref as VxeGridInstance<RowVO>
      if ($grid1 && $grid2) {
        const printRest1 = await $grid1.getPrintHtml()
        const printRest2 = await $grid2.getPrintHtml()
        VxeUI.print({
          title: '打印多张表',
          showPageNumber: true,
          // 使用自定义分页模式，放弃内置的自动分页功能，可以灵活自定义实现任意分页
          pageBreaks: [
            // 第一页
            {
              headerHtml: '<div style="text-align: center;font-size: 28px;">第一张表</div>',
              bodyHtml: printRest1.html
            },
            // 第二页
            {
              headerHtml: '<div style="text-align: center;font-size: 28px;">第二张表</div>',
              bodyHtml: printRest2.html
            }
          ]
        })
      }
    }
  }
})
</script>
