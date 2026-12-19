<template>
  <div>
    <vxe-table
      border
      :menu-config="menuConfig"
      :data="tableData"
      @menu-click="menuClickEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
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
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const menuConfig: VxeTablePropTypes.MenuConfig = {
      body: {
        options: [
          [
            { code: 'myBtn1', name: '按钮1' },
            { code: 'myBtn2', name: '按钮2' },
            { code: 'myBtn2', name: '按钮3' }
          ]
        ]
      }
    }

    return {
      tableData,
      menuConfig
    }
  },
  methods: {
    menuClickEvent ({ menu }) {
      switch (menu.code) {
        case 'myBtn1':
          VxeUI.modal.message({
            content: '点击了按钮1'
          })
          break
        case 'myBtn2':
          VxeUI.modal.message({
            content: '点击了按钮2'
          })
          break
        case 'myBtn3':
          VxeUI.modal.message({
            content: '点击了按钮3'
          })
          break
      }
    }
  }
})
</script>
