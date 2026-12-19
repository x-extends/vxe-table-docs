<template>
  <div>
    <p>
      <vxe-button @click="expandAllTreeEvent">展开所有树</vxe-button>
      <vxe-button @click="claseExpandTreeEvent">关闭所有树展开</vxe-button>
      <vxe-button @click="expandAllRowEvent">展开所有行</vxe-button>
      <vxe-button @click="clearExpandRowEvent">关闭所有行展开</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #expand_content="{ row }">
        <ul class="expand-wrapper">
          <li>
            <span>ID：</span>
            <span>{{ row.id }}</span>
          </li>
          <li>
            <span>Name：</span>
            <span>{{ row.name }}</span>
          </li>
          <li>
            <span>Date</span>
            <span>{{ row.date }}</span>
          </li>
        </ul>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      columnConfig: { resizable: true },
      treeConfig: { transform: true },
      columns: [
        { field: 'name', title: '姓名', treeNode: true },
        { type: 'expand', title: 'Details', width: 80, slots: { content: 'expand_content' } },
        { field: 'size', title: '尺寸' },
        { field: 'type', title: '类型' },
        { field: 'date', title: '日期' }
      ],
      data: [
        { id: 10000, parentId: null, name: 'test abc1', type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01' },
        { id: 24300, parentId: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
        { id: 20045, parentId: 24300, name: 'test abc4', type: 'html', size: 600, date: '2021-04-01' },
        { id: 10053, parentId: 24300, name: 'test abc96', type: 'avi', size: 0, date: '2021-04-01' },
        { id: 24330, parentId: 10053, name: 'test abc5', type: 'txt', size: 25, date: '2021-10-01' },
        { id: 21011, parentId: 10053, name: '李四6', type: 'pdf', size: 512, date: '2020-01-01' },
        { id: 22200, parentId: 10053, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23666, parentId: null, name: '赵六8', type: 'xlsx', size: 2048, date: '2020-11-01' },
        { id: 23677, parentId: 23666, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23671, parentId: 23677, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23672, parentId: 23677, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23688, parentId: 23666, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23681, parentId: 23688, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23682, parentId: 23688, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 24555, parentId: null, name: 'test abc9', type: 'avi', size: 224, date: '2020-10-01' },
        { id: 24566, parentId: 24555, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 24577, parentId: 24555, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    expandAllTreeEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setAllTreeExpand(true)
      }
    },
    claseExpandTreeEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.clearTreeExpand()
      }
    },
    expandAllRowEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.setAllRowExpand(true)
      }
    },
    clearExpandRowEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.clearRowExpand()
      }
    }
  }
})
</script>
