<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

type RowVO = (string | number)[]

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      rowConfig: {
        useKey: true,
        keyField: '0'
      },
      columnConfig: {
        useKey: true
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: '1', title: '姓名' },
        { field: '2', title: '性别' },
        { field: '3', title: '年龄' },
        { field: '4', title: 'Html', type: 'html', showOverflow: true },
        { field: '5', title: '岗位', showOverflow: true }
      ],
      data: [
        [101, '赵六4', '男', 26, '<a href="https://github.com/x-extends/vxe-table">我是链接</a>', '前端'],
        [102, '李四2', '男', 28, '<img height="40" src="https://vxeui.com/resource/img/546.gif">', '后端'],
        [103, '张三1', '女', 22, '<div><span style="color: red">我是 Html 片段</span></div>', '设计师'],
        [104, '王五3', '女', 20, '<img height="40" src="https://n.sinaimg.cn/sinacn17/w120h120/20180314/89fc-fyscsmv5911424.gif">', '程序员鼓励师']
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
