<template>
  <div>
    <p>
      <vxe-button @click="getTreeExpansionEvent">获取已展开</vxe-button>
      <vxe-button @click="expandAllEvent">展开所有</vxe-button>
      <vxe-button @click="clearExpandEvent">关闭所有</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions" @toggle-tree-expand="toggleTreeExpandEvent"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  type: string
  size: number
  date: string,
  children?: RowVO[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      columnConfig: {
        resizable: true
      },
      treeConfig: {},

      columns: [
        { field: 'name', title: '姓名', treeNode: true },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 1000, name: 'test abc1', type: 'mp3', size: 1024, date: '2020-08-01' },
        {
          id: 1005,
          name: '李四2',
          type: 'mp4',
          size: 0,
          date: '2021-04-01',
          children: [
            { id: 24300, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
            { id: 20045, name: 'test abc4', type: 'html', size: 600, date: '2021-04-01' },
            {
              id: 10053,
              name: 'test abc96',
              type: 'avi',
              size: 0,
              date: '2021-04-01',
              children: [
                { id: 24330, name: 'test abc5', type: 'txt', size: 25, date: '2021-10-01' },
                { id: 21011, name: '李四6', type: 'pdf', size: 512, date: '2020-01-01' },
                { id: 22200, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' }
              ]
            }
          ]
        },
        { id: 23666, name: '赵六8', type: 'xlsx', size: 2048, date: '2020-11-01' },
        { id: 24555, name: 'test abc9', type: 'avi', size: 224, date: '2020-10-01' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    getTreeExpansionEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const treeExpandRecords = $grid.getTreeExpandRecords()
        VxeUI.modal.alert(treeExpandRecords.length)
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
    },
    toggleTreeExpandEvent (params: any) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const { row, expanded } = params
        console.log('节点展开事件', expanded, '获取父节点：', $grid.getParentRow(row))
      }
    }
  }
})
</script>
