<template>
  <div>
    <vxe-grid v-bind="gridOptions" @sort-change="sortChangeEvent"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTablePropTypes, VxeGridProps, VxeWithRequired } from 'vxe-table'
import XEUtils from 'xe-utils'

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
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      height: 500,
      loading: false,
      sortConfig: { remote: true },
      treeConfig: { childrenField: 'children' },
      columns: [
        { field: 'id', title: 'ID', width: 80 },
        { field: 'name', title: '名称', treeNode: true },
        { field: 'size', title: '大小', width: 140 },
        { field: 'type', title: '类型', width: 140 },
        { field: 'date', title: '修改日期', width: 260, sortable: true }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  mounted () {
    this.findList()
  },
  methods: {
    // 模拟后台接口
    findList (order?: VxeTablePropTypes.SortOrder) {
      this.gridOptions.loading = true
      setTimeout(() => {
        this.gridOptions.loading = false
        // 将有关联的列表转成树结构
        const mockData = [
          { id: 1000, parentId: null, name: 'test abc1', type: 'mp3', size: 1024, date: '2020-08-01' },
          { id: 1005, parentId: 1000, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01' },
          { id: 24300, parentId: 1000, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
          { id: 20045, parentId: null, name: 'test abc4', type: 'html', size: 600, date: '2021-04-01' },
          { id: 20046, parentId: 20045, name: 'test abc66', type: 'html', size: 55, date: '2021-04-23' },
          { id: 26897, parentId: 1000, name: '王五223', type: 'avi', size: 1024, date: '2020-03-01' },
          { id: 20146, parentId: 26897, name: 'test ab44c4', type: 'html', size: 67, date: '2021-04-22' },
          { id: 20356, parentId: 26897, name: 'test abc5666', type: 'html', size: 55, date: '2021-05-23' },
          { id: 10053, parentId: null, name: 'test abc96', type: 'avi', size: 0, date: '2021-04-01' },
          { id: 24330, parentId: 10053, name: 'test abc5', type: 'txt', size: 25, date: '2021-10-01' },
          { id: 21011, parentId: 24330, name: '李四6', type: 'pdf', size: 512, date: '2020-01-01' },
          { id: 22200, parentId: 10053, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
          { id: 22201, parentId: 22200, name: '赵六88', type: 'mp3', size: 34, date: '2021-07-01' },
          { id: 22266, parentId: 22200, name: '王五167', type: 'mp3', size: 34, date: '2021-07-22' },
          { id: 22277, parentId: 22200, name: '张三3457', type: 'mp3', size: 5, date: '2021-07-15' },
          { id: 22886, parentId: 22200, name: '王五6787', type: 'mp3', size: 1, date: '2021-01-22' },
          { id: 23666, parentId: null, name: '赵六8', type: 'xlsx', size: 2048, date: '2020-11-01' },
          { id: 24555, parentId: null, name: 'test abc9', type: 'avi', size: 224, date: '2020-10-01' }
        ]
        if (order === 'asc') {
          this.gridOptions.data = XEUtils.toArrayTree(mockData, { key: 'id', parentKey: 'parentId', sortKey: 'date', reverse: false })
        } else if (order === 'desc') {
          this.gridOptions.data = XEUtils.toArrayTree(mockData, { key: 'id', parentKey: 'parentId', sortKey: 'date', reverse: true })
        } else {
          this.gridOptions.data = XEUtils.toArrayTree(mockData, { key: 'id', parentKey: 'parentId' })
        }
      }, 300)
    },
    sortChangeEvent ({ order }: any) {
      this.findList(order)
    }
  }
})
</script>
