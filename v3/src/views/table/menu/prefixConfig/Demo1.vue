<template>
  <div>
    <vxe-table
      border
      show-footer
      :footer-data="footerData"
      :data="tableData"
      :menu-config="menuConfig"
      @menu-click="contextMenuClickEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" sortable></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址"></vxe-column>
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
      header: {
        options: [
          [
            { code: 'custom1', name: '自定义前缀图标', prefixConfig: { icon: 'vxe-icon-download' } },
            { code: 'custom2', name: '自定义前缀内容', prefixConfig: { content: 'Ctrl+S' } }
          ]
        ]
      },
      body: {
        options: [
          [
            { code: 'custom3', name: '自定义前缀图标', prefixConfig: { icon: 'vxe-icon-download' } },
            { code: 'custom4', name: '自定义前缀内容', prefixConfig: { content: 'Ctrl+S' } }
          ],
          [
            {
              code: 'custom5',
              name: '二级菜单',
              children: [
                { code: 'custom6', name: '自定义前缀图标', prefixConfig: { icon: 'vxe-icon-download' } },
                { code: 'custom7', name: '自定义前缀内容', prefixConfig: { content: 'Ctrl+S' } }
              ]
            }
          ]
        ]
      },
      footer: {
        options: [
          [
            { code: 'custom8', name: '前缀图标', prefixConfig: { icon: 'vxe-icon-download' } },
            { code: 'custom9', name: '前缀内容', prefixConfig: { content: 'Ctrl+S' } }
          ]
        ]
      }
    }

    const footerData: VxeTablePropTypes.FooterData = [
      { age: 106 }
    ]

    return {
      tableData,
      menuConfig,
      footerData
    }
  },
  methods: {
    contextMenuClickEvent ({ menu }) {
      VxeUI.modal.alert(`点击了 ${menu.name} 选项`)
    }
  }
})
</script>
