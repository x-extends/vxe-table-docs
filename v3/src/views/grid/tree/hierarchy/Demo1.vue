<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  keyId: number
  name: string
  type: string
  size: number
  date: string
  childList?: RowVO[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      treeConfig: {
        rowField: 'keyId',
        childrenField: 'childList'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, treeNode: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { keyId: 10000, name: '张三1', type: 'mp3', size: 1024, date: '2020-08-01' },
        {
          keyId: 10050,
          name: '李四2',
          type: 'mp4',
          size: 0,
          date: '2021-04-01',
          childList: [
            {
              keyId: 24300,
              name: '王五3',
              type: 'avi',
              size: 1024,
              date: '2020-03-01',
              childList: [
                { keyId: 20045, name: '赵六4', type: 'html', size: 600, date: '2021-04-01' },
                {
                  keyId: 10053,
                  name: '张三5',
                  type: 'avi',
                  size: 0,
                  date: '2021-04-01',
                  childList: [
                    { keyId: 24330, name: '李四6', type: 'txt', size: 25, date: '2021-10-01' },
                    { keyId: 21011, name: '王五7', type: 'pdf', size: 512, date: '2020-01-01' },
                    { keyId: 22200, name: '赵六8', type: 'js', size: 1024, date: '2021-06-01' }]
                }
              ]
            }]
        },
        {
          keyId: 23666,
          name: '张三9',
          type: 'xlsx',
          size: 2048,
          date: '2020-11-01',
          childList: [
            {
              keyId: 23677,
              name: '李四10',
              type: 'js',
              size: 1024,
              date: '2021-06-01',
              childList: [
                { keyId: 23671, name: '王五11', type: 'js', size: 1024, date: '2021-06-01' },
                { keyId: 23672, name: '赵六12', type: 'js', size: 1024, date: '2021-06-01' }]
            },
            {
              keyId: 23688,
              name: '张三13',
              type: 'js',
              size: 1024,
              date: '2021-06-01',
              childList: [
                { keyId: 23681, name: '李四14', type: 'js', size: 1024, date: '2021-06-01' },
                { keyId: 23682, name: '王五15', type: 'js', size: 1024, date: '2021-06-01' }]
            }
          ]
        },
        {
          keyId: 24555,
          name: '赵六16',
          type: 'avi',
          size: 224,
          date: '2020-10-01',
          childList: [
            { keyId: 24566, name: '张三17', type: 'js', size: 1024, date: '2021-06-01' },
            { keyId: 24577, name: '李四18', type: 'js', size: 1024, date: '2021-06-01' }]
        }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
