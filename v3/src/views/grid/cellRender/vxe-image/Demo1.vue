<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  imgUrl: string
}

export default Vue.extend({
  data () {
    const imgUrlCellRender: VxeColumnPropTypes.CellRender = {
      name: 'VxeImage',
      props: {
        width: 36,
        height: 36
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'imgUrl', title: '图片', width: 80, cellRender: imgUrlCellRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' },
        { id: 10002, name: '李四2', role: '测试工程师', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' },
        { id: 10003, name: '王五3', role: '产品经理', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' }
      ]
    }

    return {
      gridOptions,
      imgUrlCellRender
    }
  }
})
</script>
