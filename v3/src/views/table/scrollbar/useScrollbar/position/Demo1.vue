<template>
  <div>
    X：<vxe-radio-group v-model="scrollbarConfig.xConfig.position">
      <vxe-radio-button checked-value="top" content="top"></vxe-radio-button>
      <vxe-radio-button checked-value="bottom" content="bottom"></vxe-radio-button>
    </vxe-radio-group>
    Y：<vxe-radio-group v-model="scrollbarConfig.yConfig.position">
      <vxe-radio-button checked-value="left" content="left"></vxe-radio-button>
      <vxe-radio-button checked-value="right" content="right"></vxe-radio-button>
    </vxe-radio-group>
    边距：<vxe-switch v-model="scrollbarConfig.padding"></vxe-switch>

    <vxe-table
      border
      show-footer
      use-scrollbar
      height="400"
      :scrollbar-config="scrollbarConfig"
      :footer-data="footerData"
      :data="tableData"
    >
      <vxe-column field="seq" type="seq" width="70" fixed="left"></vxe-column>
      <vxe-column field="name" title="姓名" width="300"></vxe-column>
      <vxe-column field="sex" title="性别" width="300"></vxe-column>
      <vxe-column field="age" title="年龄" width="250"></vxe-column>
      <vxe-column field="attr1" title="Attr1" width="360"></vxe-column>
      <vxe-column field="attr2" title="Attr2" width="240"></vxe-column>
      <vxe-column field="attr3" title="Attr3" width="300"></vxe-column>
      <vxe-column field="address" title="地址" min-width="400"></vxe-column>
      <vxe-column field="role" title="岗位" width="200" fixed="right"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTablePropTypes, VxeWithRequired } from 'vxe-table'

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
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
      { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 100010, name: '李四10', role: '开发工程师', sex: '女', age: 35, address: '上海市浦东新区' }
    ]

    const scrollbarConfig: VxeWithRequired<VxeTablePropTypes.ScrollbarConfig, 'xConfig' | 'yConfig'> = {
      padding: false,
      xConfig: {
        position: 'top'
      },
      yConfig: {
        position: 'left'
      }
    }

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', name: '222', age: '555', attr2: '555', role: '111' }
    ]

    return {
      tableData,
      footerData,
      scrollbarConfig
    }
  }
})
</script>
