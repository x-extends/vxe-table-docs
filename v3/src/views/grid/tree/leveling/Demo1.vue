<template>
  <div>
    <div>
      <vxe-button @click="expandNodeEvent">展开指定节点</vxe-button>
      <vxe-button @click="expandAllEvent">展开所有</vxe-button>
      <vxe-button @click="clearExpandEvent">关闭所有</vxe-button>
    </div>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance, VxeWithRequired } from 'vxe-table'

interface RowVO {
  keyId: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      treeConfig: {
        transform: true,
        rowField: 'keyId',
        parentField: 'parentId'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300, treeNode: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { keyId: 10000, parentId: null, name: '张三1', type: 'mp3', size: 1024, date: '2020-08-01' },
        { keyId: 10050, parentId: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01' },
        { keyId: 24300, parentId: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
        { keyId: 20045, parentId: 24300, name: '赵六4', type: 'html', size: 600, date: '2021-04-01' },
        { keyId: 10053, parentId: 24300, name: '张三5', type: 'avi', size: 0, date: '2021-04-01' },
        { keyId: 24330, parentId: 10053, name: '李四6', type: 'txt', size: 25, date: '2021-10-01' },
        { keyId: 21011, parentId: 10053, name: '王五7', type: 'pdf', size: 512, date: '2020-01-01' },
        { keyId: 22200, parentId: 10053, name: '赵六8', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 23666, parentId: null, name: '张三9', type: 'xlsx', size: 2048, date: '2020-11-01' },
        { keyId: 23677, parentId: 23666, name: '李四10', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 23671, parentId: 23677, name: '王五11', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 23672, parentId: 23677, name: '赵六12', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 23688, parentId: 23666, name: '张三13', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 23681, parentId: 23688, name: '李四14', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 23682, parentId: 23688, name: '王五15', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 24555, parentId: null, name: '赵六16', type: 'avi', size: 224, date: '2020-10-01' },
        { keyId: 24566, parentId: 24555, name: '张三17', type: 'js', size: 1024, date: '2021-06-01' },
        { keyId: 24577, parentId: 24555, name: '李四18', type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    expandNodeEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setTreeExpand(this.gridOptions.data[1], true)
      }
    },
    expandAllEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setAllTreeExpand(true)
      }
    },
    clearExpandEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.clearTreeExpand()
      }
    }
  }
})
</script>
