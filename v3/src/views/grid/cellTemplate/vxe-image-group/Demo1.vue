<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #imgList_default="{ row }">
        <vxe-image-group :url-list="row.imgList" :image-style="{width: 36, height: 36}"></vxe-image-group>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  imgList: string[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'imgList', title: '图片组', width: 300, slots: { default: 'imgList_default' } }
      ],
      data: [
        {
          id: 10001,
          name: '张三1',
          role: '开发工程师',
          imgList: [
            'https://vxeui.com/resource/img/fj581.jpeg'
          ]
        },
        {
          id: 10002,
          name: '李四2',
          role: '测试工程师',
          imgList: [
            'https://vxeui.com/resource/img/fj577.jpg',
            'https://vxeui.com/resource/img/fj581.jpeg',
            'https://vxeui.com/resource/img/fj573.jpeg',
            'https://vxeui.com/resource/img/fj562.png'
          ]
        },
        {
          id: 10003,
          name: '王五3',
          role: '产品经理',
          imgList: [
            'https://vxeui.com/resource/img/fj577.jpg',
            'https://vxeui.com/resource/img/fj573.jpeg'
          ]
        }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
