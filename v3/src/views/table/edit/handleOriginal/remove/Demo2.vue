<template>
  <div>
    <vxe-button status="error" @click="removeSelectEvent">批量删除</vxe-button>
    <vxe-button status="success" @click="getRemoveEvent">获取已删除数据</vxe-button>
    <vxe-table
      border
      show-overflow
      keep-source
      height="400"
      ref="tableRef"
      :row-config="rowConfig"
      :tree-config="treeConfig"
      :edit-config="editConfig"
      :data="tableData">
      <vxe-column type="checkbox" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-midth="300" tree-node :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="size" title="尺寸" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="type" title="类型" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="date" title="日期" :edit-render="{name: 'input'}"></vxe-column>
      <vxe-column field="action" title="操作" width="140">
        <template #default="{ row }">
          <vxe-button mode="text" status="error" @click="removeRow(row)">删除</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTablePropTypes, VxeTableInstance } from 'vxe-table'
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
    const tableData: RowVO[] = [
      { id: 10000, parentId: null, name: '张三1', type: 'mp3', size: 1024, date: '2020-08-01' },
      { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01' },
      { id: 24300, parentId: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
      { id: 20045, parentId: 24300, name: '赵六4', type: 'html', size: 600, date: '2021-04-01' },
      { id: 10053, parentId: 24300, name: '张三5', type: 'avi', size: 0, date: '2021-04-01' },
      { id: 24330, parentId: 10053, name: '李四6', type: 'txt', size: 25, date: '2021-10-01' },
      { id: 21011, parentId: 10053, name: '王五7', type: 'pdf', size: 512, date: '2020-01-01' },
      { id: 22200, parentId: 10053, name: '赵六8', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 23666, parentId: null, name: '张三9', type: 'xlsx', size: 2048, date: '2020-11-01' },
      { id: 23677, parentId: 23666, name: '李四10', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 23671, parentId: 23677, name: '王五11', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 23672, parentId: 23677, name: '赵六12', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 23688, parentId: 23666, name: '张三13', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 23681, parentId: 23688, name: '李四14', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 23682, parentId: 23688, name: '王五15', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 24555, parentId: null, name: '赵六16', type: 'avi', size: 224, date: '2020-10-01' },
      { id: 24566, parentId: 24555, name: '张三17', type: 'js', size: 1024, date: '2021-06-01' },
      { id: 24577, parentId: 24555, name: '李四18', type: 'js', size: 1024, date: '2021-06-01' }
    ]

    const removeRecords: RowVO[] = []

    const rowConfig : VxeTablePropTypes.RowConfig = {
      keyField: 'id'
    }

    const treeConfig: VxeTablePropTypes.TreeConfig = {
      transform: true,
      rowField: 'id',
      parentField: 'parentId',
      childrenField: 'children'
    }

    const editConfig: VxeTablePropTypes.EditConfig = {
      trigger: 'click',
      mode: 'cell',
      showStatus: true
    }

    return {
      tableData,
      rowConfig,
      treeConfig,
      editConfig,
      removeRecords
    }
  },
  methods: {
    removeRow (row: RowVO) {
      const delIds: number[] = []
      XEUtils.eachTree([row], item => {
        if (!this.removeRecords.some(obj => item.id === obj.id)) {
          delIds.push(item.id)
          this.removeRecords.push(item)
        }
      }, { children: 'children' })
      this.tableData = this.tableData.filter(item => !delIds.includes(item.id))
      VxeUI.modal.message({
        content: '数据已删除',
        status: 'success'
      })
    },
    async removeSelectEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const selectRecords = $table.getCheckboxRecords()
        if (selectRecords.length > 0) {
          const delIds: number[] = []
          XEUtils.eachTree(selectRecords, item => {
            if (!this.removeRecords.some(obj => item.id === obj.id)) {
              delIds.push(item.id)
              this.removeRecords.push(item)
            }
          }, { children: 'children' })
          this.tableData = this.tableData.filter(item => !delIds.includes(item.id))
          VxeUI.modal.message({
            content: '已删除选中',
            status: 'success'
          })
        } else {
          VxeUI.modal.message({
            content: '未选择数据',
            status: 'info'
          })
        }
      }
    },
    getRemoveEvent () {
      VxeUI.modal.alert(`删除：${this.removeRecords.length} 行`)
    }
  }
})
</script>
