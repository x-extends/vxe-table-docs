<template>
  <div>
    <vxe-table
      border
      :row-config="rowConfig"
      :row-drag-config="rowDragConfig"
      :column-config="columnConfig"
      :tree-config="treeConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="300" tree-node drag-sort></vxe-column>
      <vxe-column field="size" title="尺寸"></vxe-column>
      <vxe-column field="type" title="类型"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  code: number
  parentCode: number | null
  name: string
  type: string
  size: number
  date: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { code: 10000, parentCode: null, name: '张三1', type: 'mp3', size: 1024, date: '2020-08-01' },
      { code: 10050, parentCode: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01' },
      { code: 24300, parentCode: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
      { code: 20045, parentCode: 24300, name: '赵六4', type: 'html', size: 600, date: '2021-04-01' },
      { code: 10053, parentCode: 24300, name: '张三5', type: 'avi', size: 0, date: '2021-04-01' },
      { code: 24330, parentCode: 10053, name: '李四6', type: 'txt', size: 25, date: '2021-10-01' },
      { code: 21011, parentCode: 10053, name: '王五7', type: 'pdf', size: 512, date: '2020-01-01' },
      { code: 22200, parentCode: 10053, name: '赵六8', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 23666, parentCode: null, name: '张三9', type: 'xlsx', size: 2048, date: '2020-11-01' },
      { code: 23677, parentCode: 23666, name: '李四10', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 23671, parentCode: 23677, name: '王五11', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 23672, parentCode: 23677, name: '赵六12', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 23688, parentCode: 23666, name: '张三13', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 23681, parentCode: 23688, name: '李四14', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 23682, parentCode: 23688, name: '王五15', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 24555, parentCode: null, name: '赵六16', type: 'avi', size: 224, date: '2020-10-01' },
      { code: 24566, parentCode: 24555, name: '张三17', type: 'js', size: 1024, date: '2021-06-01' },
      { code: 24577, parentCode: 24555, name: '李四18', type: 'js', size: 1024, date: '2021-06-01' }
    ]

    const rowConfig: VxeTablePropTypes.RowConfig<RowVO> = {
      drag: true
    }

    const rowDragConfig: VxeTablePropTypes.RowDragConfig<RowVO> = {
      isCrossDrag: true,
      isSelfToChildDrag: true,
      isToChildDrag: true,
      isAutoExpandToChild: true
    }

    const columnConfig: VxeTablePropTypes.ColumnConfig<RowVO> = {
    }

    const treeConfig: VxeTablePropTypes.TreeConfig<RowVO> = {
      transform: true,
      rowField: 'code',
      parentField: 'parentCode'
    }

    return {
      tableData,
      rowConfig,
      rowDragConfig,
      columnConfig,
      treeConfig
    }
  }
})
</script>
