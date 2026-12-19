<template>
  <div>
    <vxe-button status="primary" @click="listToGroup()">取消分组</vxe-button>
    <vxe-button status="primary" @click="listToGroup('name')">按名称分组</vxe-button>
    <vxe-button status="primary" @click="listToGroup('type')">按类型分组</vxe-button>
    <vxe-button status="primary" @click="listToGroup('date')">按时间分组</vxe-button>

    <vxe-table
      show-overflow
      border="inner"
      height="400"
      :tree-config="treeConfig"
      :data="tableData">
      <vxe-column field="name" title="姓名" tree-node></vxe-column>
      <vxe-column field="size" title="尺寸"></vxe-column>
      <vxe-column field="type" title="类型"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTablePropTypes } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  type: string
  size: string
  date: string
  children?: RowVO[]
}

const allList: RowVO[] = [
  { id: 10000, name: '张三1', type: 'mp3', size: '1024', date: '2020-08-01' },
  { id: 10050, name: '李四2', type: 'mp4', size: '0', date: '2021-04-01' },
  { id: 24300, name: '王五3', type: 'avi', size: '1024', date: '2020-03-01' },
  { id: 20045, name: '赵六4', type: 'html', size: '600', date: '2021-04-01' },
  { id: 10053, name: '张三5', type: 'avi', size: '0', date: '2021-04-01' },
  { id: 24330, name: '李四6', type: 'txt', size: '25', date: '2021-10-01' },
  { id: 21011, name: '王五7', type: 'pdf', size: '512', date: '2020-01-01' },
  { id: 22200, name: '赵六8', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 23666, name: '张三9', type: 'xlsx', size: '2048', date: '2020-11-01' },
  { id: 23677, name: '张三9', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 23671, name: '王五3', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 23672, name: '李四6', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 23688, name: '赵六8', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 23681, name: '李四2', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 23682, name: '赵六8', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 24555, name: '张三1', type: 'avi', size: '224', date: '2020-10-01' },
  { id: 24566, name: '李四2', type: 'js', size: '1024', date: '2021-06-01' },
  { id: 24577, name: '张三1', type: 'js', size: '1024', date: '2021-06-01' }
]

let idKey = 1
const handleGroupByField = (list: RowVO[], field: string) => {
  const result: RowVO[] = []
  XEUtils.each(XEUtils.groupBy(list, field), (childList, field) => {
    result.push({
      id: idKey++,
      name: field,
      type: '',
      size: '',
      date: '',
      children: childList
    })
  })
  return XEUtils.toTreeArray(result, { key: 'id', parentKey: 'parentId', children: 'children' })
}

export default Vue.extend({
  data () {
    const treeConfig: VxeTablePropTypes.TreeConfig<RowVO> = {
      transform: true,
      rowField: 'id',
      parentField: 'parentId'
    }

    return {
      treeConfig,
      tableData: allList
    }
  },
  methods: {
    listToGroup (field?: string) {
      if (field) {
        this.treeConfig.transform = true
        this.tableData = handleGroupByField(allList, field)
      } else {
        this.treeConfig.transform = false
        this.tableData = allList
      }
    }
  }
})

</script>
