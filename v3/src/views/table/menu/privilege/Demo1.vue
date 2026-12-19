<template>
  <div>
    <vxe-switch v-model="menuConfig.enabled"></vxe-switch>
    <vxe-table
      border
      show-footer
      ref="tableRef"
      height="400"
      :row-config="{isCurrent: true}"
      :column-config="{isCurrent: true}"
      :data="tableData"
      :menu-config="menuConfig"
      :footer-data="footerData"
      @header-cell-menu="headerCellContextMenuEvent"
      @cell-menu="cellContextMenuEvent"
      @menu-click="contextMenuClickEvent">
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" sortable></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="time" title="Time"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTablePropTypes, VxeTableInstance } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 36, address: '广州市天河区' },
      { id: 10005, name: '张三5', role: '设计师', sex: '男', age: 41, address: '广州市天河区' },
      { id: 10006, name: '李四6', role: '产品经理', sex: '男', age: 38, address: '深圳市南山区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '女', age: 44, address: '广州市天河区' }
    ]

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', age: 135 }
    ]

    const menuConfig: VxeTablePropTypes.MenuConfig<RowVO> = {
      enabled: true,
      header: {
        options: [
          [
            { code: 'exportAll', name: '导出所有.csv', visible: true, disabled: false }
          ]
        ]
      },
      body: {
        options: [
          [
            { code: 'details', name: '查看详情', prefixConfig: { icon: 'vxe-icon-link' }, visible: true, disabled: false }
          ],
          [
            { code: 'copy', name: '复制（Ctrl+C）', prefixConfig: { icon: 'vxe-icon-copy' }, visible: true, disabled: false },
            { code: 'clear', name: '清除内容', prefixConfig: { icon: 'vxe-icon-delete-fill' }, visible: true, disabled: false }
          ],
          [
            { code: 'remove', name: '删除', visible: true, disabled: false },
            {
              code: 'filter',
              name: '筛选',
              visible: true,
              disabled: false,
              children: [
                { code: 'clearFilter', name: '清除筛选', visible: true, disabled: false },
                { code: 'filterSelect', name: '按所选单元格的值筛选', visible: true, disabled: false }
              ]
            },
            {
              code: 'sort',
              name: '排序',
              visible: true,
              disabled: false,
              children: [
                { code: 'clearSort', name: '清除排序', visible: true, disabled: false },
                { code: 'sortAsc', name: '升序', visible: true, disabled: false },
                { code: 'sortDesc', name: '倒序', visible: true, disabled: false }
              ]
            },
            { code: 'print', name: '打印（Ctrl+P）', disabled: true }
          ]
        ]
      },
      footer: {
        options: [
          [
            { code: 'clearAll', name: '清空数据', visible: true, disabled: false }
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

    return {
      tableData,
      footerData,
      menuConfig
    }
  },
  methods: {
    headerCellContextMenuEvent ({ column }) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.setCurrentColumn(column)
      }
    },
    cellContextMenuEvent ({ row }) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.setCurrentRow(row)
      }
    },
    contextMenuClickEvent ({ menu }) {
      VxeUI.modal.message({ content: `点击了 "${menu.name}"`, status: 'info' })
    }
  }
})
</script>
