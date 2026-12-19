<template>
  <div>
    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
      @cell-menu="cellMenuEvent"
      @menu-click="menuClickEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      height: 400,
      rowConfig: {
        isCurrent: true
      },
      columnConfig: {
        resizable: true
      },
      columns: [
        { field: 'checkbox', type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', width: 340 },
        { field: 'nickname', title: '昵称', width: 420 },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'role', title: '岗位', width: 280 },
        { field: 'attr1', title: 'Attr1', minWidth: 360 },
        { field: 'address', title: '地址', width: 300 }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ],
      menuConfig: {
        header: {
          options: [
            [
              { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' } }
            ]
          ]
        },
        body: {
          options: [
            [
              { code: 'copy', name: '复制内容（Ctrl+C）', prefixConfig: { icon: 'vxe-icon-copy' } },
              { code: 'clear', name: '清除内容' },
              { code: 'reload', name: '刷新表格' }
            ],
            [
              {
                code: 'fixed',
                name: '冻结列',
                children: [
                  { code: 'cancelFixed', name: '取消冻结' },
                  { code: 'fixedLeft', name: '冻结在左侧', prefixConfig: { icon: 'vxe-icon-fixed-left' } },
                  { code: 'fixedRight', name: '冻结在右侧', prefixConfig: { icon: 'vxe-icon-fixed-right' } }
                ]
              }
            ],
            [
              { code: 'myPrint', name: '打印（Ctrl+P）', prefixConfig: { icon: 'vxe-icon-print' } },
              { code: 'myExport', name: '导出.csv', prefixConfig: { icon: 'vxe-icon-download' } }
            ]
          ]
        },
        footer: {
          options: [
            [
              { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' } }
            ]
          ]
        }
      },
      footerData: [
        { checkbox: '合计', age: 135 }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    cellMenuEvent ({ row }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setCurrentRow(row)
      }
      console.log('触发 cell-menu')
    },
    menuClickEvent ({ menu }) {
      VxeUI.modal.message({ content: `点击了 ${menu.code}`, status: 'success' })
      console.log('触发 menu-click')
    }
  }
})
</script>
