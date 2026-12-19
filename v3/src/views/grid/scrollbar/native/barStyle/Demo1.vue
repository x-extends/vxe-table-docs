<template>
  <div>
    滚动条宽度：<vxe-slider v-model="gridOptions.scrollbarConfig.width" immediate show-tooltip></vxe-slider>

    <vxe-grid class="mytable-scrollbar" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeWithRequired } from 'vxe-table'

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
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'scrollbarConfig'> = {
      border: true,
      showFooter: true,
      height: 400,
      useScrollbar: false,
      scrollbarConfig: {
        width: 6
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70, fixed: 'left' },
        { field: 'name', title: '姓名', width: 300 },
        { field: 'sex', title: '性别', width: 300 },
        { field: 'age', title: '年龄', width: 250 },
        { field: 'attr1', title: 'Attr1', width: 360 },
        { field: 'attr2', title: 'Attr2', width: 240 },
        { field: 'attr3', title: 'Attr3', width: 300 },
        { field: 'address', title: '地址', minWidth: 400 },
        { field: 'role', title: '岗位', width: 200, fixed: 'right' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 100010, name: '李四10', role: '开发工程师', sex: '女', age: 35, address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', name: '222', age: '555', attr2: '555', role: '111' }
      ]
    }

    return {
      gridOptions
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
