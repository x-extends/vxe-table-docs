<template>
  <div>
    <vxe-button @click="printEvent">直接打印</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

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
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    printEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.getPrintHtml().then(({ html }) => {
          VxeUI.print({
            pageStyle: {
              margin: 0
            },
            headerHtml: '<div style="font-size: 40px;text-align: center;">自定义页眉</div>',
            footerHtml ({ currentPage, pageCount }) {
              return `<div style="font-size: 20px;padding-top: 20px;text-align: center;">
                <span>自定义页尾，当前页码：${currentPage} 总页数：${pageCount}</span>
              </div>`
            },
            // 使用自定义分页模式，放弃内置的自动分页功能，可以灵活自定义实现任意分页
            pageBreaks: [
              // 第一页
              {
                bodyHtml: '<img src="https://vxeui.com/resource/img/fj562.png" width="100%">'
              },
              // 第二页
              {
                bodyHtml: html
              }
            ]
          })
        })
      }
    }
  }
})
</script>
