<template>
  <div>
    滚动条宽度：<vxe-slider v-model="scrollbarConfig.width" immediate show-tooltip></vxe-slider>

    <vxe-table
      border
      show-footer
      class="mytable-scrollbar"
      height="400"
      :use-scrollbar="false"
      :scrollbar-config="scrollbarConfig"
      :footer-data="footerData"
      :data="tableData">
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
import type { VxeTablePropTypes } from 'vxe-table'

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

    const footerData: VxeTablePropTypes.FooterData = [
      { seq: '合计', name: '222', age: '555', attr2: '555', role: '111' }
    ]

    const scrollbarConfig: VxeTablePropTypes.ScrollbarConfig = {
      width: 12
    }

    return {
      tableData,
      scrollbarConfig,
      footerData
    }
  }
})
</script>

<style lang="scss">
.mytable-scrollbar {
  ::-webkit-scrollbar {
    width: var(--vxe-ui-table-view-scrollbar-width);
    height: var(--vxe-ui-table-view-scrollbar-height);
  }
  ::-webkit-scrollbar-thumb {
    border-radius: 4px;
  }
}

/** 默认模式 */
[data-vxe-ui-theme="light"] {
  .mytable-scrollbar {
    ::-webkit-scrollbar-track,
    ::-webkit-scrollbar-corner {
      background-color: #FFFFFF;
    }
    ::-webkit-scrollbar-thumb {
      background-color: #bfbfbf;
    }
    ::-webkit-scrollbar-thumb:hover,
    ::-webkit-scrollbar-thumb:active {
      background-color: #787878;
    }
  }
}

/** 暗黑模式 */
[data-vxe-ui-theme="dark"] {
  .mytable-scrollbar {
    ::-webkit-scrollbar-track,
    ::-webkit-scrollbar-corner {
      background-color: #151518;
    }
    ::-webkit-scrollbar-thumb {
      background-color: #bfbfbf;
    }
    ::-webkit-scrollbar-thumb:hover,
    ::-webkit-scrollbar-thumb:active {
      background-color: #A3A6AD;
    }
  }
}
</style>
