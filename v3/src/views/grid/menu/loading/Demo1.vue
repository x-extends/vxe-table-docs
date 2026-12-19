<template>
  <div>
    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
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
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'age', title: '年龄' },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '产品经理', sex: '女', age: 57, address: '广州市天河区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 39, address: '深圳市南山区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 45, address: '广州市天河区' }
      ],
      menuConfig: {
        header: {
          options: [
            [
              { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' }, visible: true, loading: false, disabled: false }
            ]
          ]
        },
        body: {
          options: [
            [
              { code: 'copy', name: '复制内容（Ctrl+C）', prefixConfig: { icon: 'vxe-icon-copy' }, visible: true, loading: false, disabled: false },
              { code: 'clear', name: '清除内容', visible: true, loading: false, disabled: false },
              { code: 'reload', name: '刷新表格', visible: true, loading: false, disabled: false }
            ],
            [
              { code: 'myPrint', name: '打印（Ctrl+P）', prefixConfig: { icon: 'vxe-icon-print' }, visible: true, loading: false, disabled: false },
              { code: 'myExport', name: '导出.csv', prefixConfig: { icon: 'vxe-icon-download' }, visible: true, loading: false, disabled: false }
            ]
          ]
        },
        footer: {
          options: [
            [
              { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' }, visible: true, loading: false, disabled: false }
            ]
          ]
        },
        visibleMethod: ({ options, row }) => {
          options.forEach(list => {
            list.forEach(item => {
              if (item.code === 'copy') {
                // 模拟后端接口
                item.loading = true
                item.disabled = true
                setTimeout(() => {
                  item.loading = false
                  item.disabled = row && ['王五3', '赵六4'].includes(row.name)
                }, 400)
              }
              if (item.code === 'clear') {
                // 模拟后端接口
                item.loading = true
                item.visible = true
                setTimeout(() => {
                  item.loading = false
                  item.visible = row && ['李四2', '王五3'].includes(row.name)
                }, 800)
              }
            })
          })
          return true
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
    menuClickEvent ({ menu, row, column }) {
      const $grid = this.$refs.gridRef as VxeGridInstance
      if ($grid) {
        switch (menu.code) {
          case 'copy':
            VxeUI.modal.message({ content: `点击了 "${menu.name}"`, status: 'info' })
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
