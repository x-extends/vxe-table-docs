<template>
  <div>
    <vxe-table
      border
      show-footer
      :footer-data="footerData"
      :data="tableData"
      :menu-config="menuConfig"
      @menu-click="contextMenuClickEvent">
      <vxe-column field="checkbox" type="checkbox" width="50"></vxe-column>
      <vxe-column field="seq" type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" width="340"></vxe-column>
      <vxe-column field="nickname" title="昵称" width="420"></vxe-column>
      <vxe-column field="age" title="年龄" width="200"></vxe-column>
      <vxe-column field="role" title="岗位" width="280"></vxe-column>
      <vxe-column field="attr1" title="Attr1" min-width="360"></vxe-column>
      <vxe-column field="address" title="地址" width="300"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTablePropTypes } from 'vxe-table'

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
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 24, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '男', age: 34, address: '上海市浦东新区' }
    ]

    const menuConfig: VxeTablePropTypes.MenuConfig<RowVO> = {
      className: 'my-menus',
      header: {
        options: [
          [
            { code: 'exportAll', name: '导出所有.csv' }
          ]
        ]
      },
      body: {
        options: [
          [
            { code: 'copy', name: '复制', prefixConfig: { icon: 'vxe-icon-copy' }, suffixConfig: { content: 'Ctrl+C' } }
          ],
          [
            { code: 'remove', name: '删除', prefixConfig: { icon: 'vxe-icon-delete-fill', className: 'color-red' } },
            {
              name: '筛选',
              children: [
                { code: 'clearFilter', name: '清除筛选' },
                { code: 'filterSelect', name: '按所选单元格的值筛选' }
              ]
            },
            {
              code: 'sort',
              name: '排序',
              prefixConfig: { icon: 'vxe-icon-sort' },
              children: [
                { code: 'clearSort', name: '清除排序' },
                { code: 'sortAsc', name: '升序', prefixConfig: { icon: 'vxe-icon-sort-alpha-asc' }, suffixConfig: { content: 'Ctrl+P' } },
                { code: 'sortDesc', name: '倒序', prefixConfig: { icon: 'vxe-icon-sort-alpha-desc' }, suffixConfig: { content: 'Ctrl+P' } }
              ]
            },
            { code: 'print', name: '打印', suffixConfig: { content: 'Ctrl+P' }, disabled: true }
          ]
        ]
      },
      footer: {
        options: [
          [
            { code: 'clearAll', name: '清空数据' }
          ]
        ]
      }
    }

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', age: 106 }
    ]

    return {
      tableData,
      menuConfig,
      footerData
    }
  },
  methods: {
    contextMenuClickEvent ({ menu }) {
      VxeUI.modal.message({ content: `点击了 "${menu.name}"`, status: 'info' })
    }
  }
})
</script>

<style lang="scss">
.my-menus {
  background-color: #F8F8F9;
}
.my-menus .vxe-ctxmenu--link {
  width: 200px;
}
.color-red {
  color: red;
}
.color-blue {
  color: blue;
}
.color-orange {
  color: orange;
}
</style>
