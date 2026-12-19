<template>
  <div>
    <vxe-table
      border
      show-footer
      :height="400"
      :row-config="rowConfig"
      :column-config="columnConfig"
      :menu-config="menuConfig"
      :footer-data="footerData"
      :data="tableData"
      @menu-click="menuClickEvent"
    >
      <vxe-column field="checkbox" type="checkbox" width="50"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="nickname" title="昵称"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="role" title="岗位"></vxe-column>
      <vxe-column field="attr1" title="Attr1"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeTablePropTypes } from 'vxe-table'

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
    const rowConfig: VxeTablePropTypes.RowConfig = {
      isCurrent: true
    }

    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      resizable: true
    }

    const menuConfig: VxeTablePropTypes.MenuConfig<RowVO> = {
      header: {
        options: [
          [
            { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' } },
            { code: 'download', name: '下载（无权限显示）', permissionCode: 'UserDownloadPage' }
          ]
        ]
      },
      body: {
        options: [
          [
            { code: 'copy', name: '复制内容（无权限显示）', permissionCode: 'CopyUserBtn1', prefixConfig: { icon: 'vxe-icon-copy' } },
            { code: 'clear', name: '清除内容（无权限操作）', permissionCode: 'DeleteUserBtn1' },
            { code: 'reload', name: '刷新表格' }
          ],
          [
            {
              code: 'fixed',
              name: '冻结列',
              children: [
                { code: 'cancelFixed', name: '取消冻结', permissionCode: 'UserManagePage' },
                { code: 'fixedLeft', name: '冻结在左侧（无权限操作）', permissionCode: 'AddUserBtn1', prefixConfig: { icon: 'vxe-icon-fixed-left' } },
                { code: 'fixedRight', name: '冻结在右侧', prefixConfig: { icon: 'vxe-icon-fixed-right' } }
              ]
            }
          ],
          [
            { code: 'myPrint', name: '打印', prefixConfig: { icon: 'vxe-icon-print' } },
            { code: 'myExport', name: '导出.csv', prefixConfig: { icon: 'vxe-icon-download' } }
          ]
        ]
      },
      footer: {
        options: [
          [
            { code: 'exportAll', name: '导出所有.csv', prefixConfig: { icon: 'vxe-icon-download' } },
            { code: 'download', name: '下载（无权限显示）', permissionCode: 'UserDownloadPage' }
          ]
        ]
      }
    }

    const footerData = [
      { checkbox: '合计', age: 135 }
    ]

    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
      { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
      { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' }
    ]

    return {
      rowConfig,
      columnConfig,
      menuConfig,
      footerData,
      tableData
    }
  },
  methods: {
    menuClickEvent ({ menu }) {
      VxeUI.modal.message({ content: `点击了 ${menu.code}`, status: 'success' })
      console.log('触发 menu-click')
    }
  }
})
</script>
