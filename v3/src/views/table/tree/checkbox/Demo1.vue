<template>
  <div>
    <vxe-table
      ref="tableRef"
      :column-config="{resizable: true}"
      :tree-config="{transform: true, rowField: 'id', parentField: 'parentId'}"
      :data="tableData"
      :checkbox-config="{labelField: 'id', highlight: true}"
      @checkbox-change="selectChangeEvent">
      <vxe-column type="checkbox" title="ID" width="280" tree-node></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="size" title="尺寸"></vxe-column>
      <vxe-column field="type" title="类型"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableInstance } from 'vxe-table'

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
    const tableData: RowVO[] = [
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

    return {
      tableData
    }
  },
  methods: {
    selectChangeEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      const records = $table.getCheckboxRecords()
      console.info(`勾选${records.length}个树形节点`, records)
    }
  }
})
</script>
