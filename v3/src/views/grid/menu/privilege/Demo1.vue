<template>
  <div>
    <vxe-switch v-model="menuConfig.enabled"></vxe-switch>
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
import type { VxeGridInstance, VxeTablePropTypes, VxeGridProps } from 'vxe-table'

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
    const menuConfig: VxeTablePropTypes.MenuConfig<RowVO> = {
      enabled: true,
      header: {
        options: [
          [
            { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' }, visible: true, disabled: false }
          ]
        ]
      },
      body: {
        options: [
          [
            { code: 'copy', name: '复制内容（Ctrl+C）', prefixConfig: { icon: 'vxe-icon-copy' }, visible: true, disabled: false },
            { code: 'clear', name: '清除内容', visible: true, disabled: false },
            { code: 'reload', name: '刷新表格', visible: true, disabled: false }
          ],
          [
            { code: 'myPrint', name: '打印（Ctrl+P）', prefixConfig: { icon: 'vxe-icon-print' }, visible: true, disabled: false },
            { code: 'myExport', name: '导出.csv', prefixConfig: { icon: 'vxe-icon-download' }, visible: true, disabled: false }
          ]
        ]
      },
      footer: {
        options: [
          [
            { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' }, visible: true, disabled: false }
          ]
        ]
      },
      visibleMethod ({ options, row, column }) {
        // 示例：只有 name 列允许操作，清除按钮只能在 age 才显示
        // 显示之前处理按钮的操作权限
        const isCopyDisabled = !column || column.field !== 'name'
        const isClearVisible = column && column.field === 'age'
        const isMyPrintVisible = row && ['王五3', '赵六4'].includes(row.name)
        const isMyExportVisible = row && ['李四2', '王五3'].includes(row.name)
        options.forEach(list => {
          list.forEach(item => {
            if (item.code === 'copy') {
              item.disabled = isCopyDisabled
            }
            if (item.code === 'clear') {
              item.visible = isClearVisible
            }
            if (item.code === 'myPrint') {
              item.visible = isMyPrintVisible
            }
            if (item.code === 'myExport') {
              item.visible = isMyExportVisible
            }
          })
        })
        return true
      }
    }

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
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'age', title: '年龄' },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ],
      menuConfig,
      footerData: [
        { checkbox: '合计', age: 135 }
      ]
    }

    return {
      gridOptions,
      menuConfig
    }
  },
  methods: {
    cellMenuEvent ({ row }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setCurrentRow(row)
      }
    },
    menuClickEvent ({ menu, row, column }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        switch (menu.code) {
          case 'copy':
            if (row && column) {
              if (VxeUI.clipboard.copy(row[column.field])) {
                VxeUI.modal.message({ content: '已复制到剪贴板！', status: 'success' })
              }
            }
            break
          case 'clear':
            $grid.clearData(row, column.field)
            break
          case 'myPrint':
            $grid.print()
            break
          case 'myExport':
            $grid.exportData()
            break
        }
      }
    }
  }
})
</script>
