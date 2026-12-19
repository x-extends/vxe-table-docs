<template>
  <div>
    <vxe-toolbar ref="toolbarRef" custom></vxe-toolbar>

    <vxe-grid ref="gridRef" v-bind="gridOptions" @menu-click="menuClickEvent">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" mode="text"></vxe-input>
      </template>
      <template #size_edit="{ row }">
        <vxe-input v-model="row.size" mode="text"></vxe-input>
      </template>
      <template #type_edit="{ row }">
        <vxe-input v-model="row.type" mode="text"></vxe-input>
      </template>
      <template #date_edit="{ row }">
        <vxe-date-picker v-model="row.date" type="date"></vxe-date-picker>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeToolbarInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
  hasChild?: boolean
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      showOverflow: true,
      keepSource: true,
      columnConfig: { resizable: true },
      treeConfig: {
        transform: true,
        rowField: 'id',
        parentField: 'parentId'
      },
      menuConfig: {
        header: {
          options: [
            [
              { code: 'hideCurrColumn', name: '隐藏列', disabled: false },
              { code: 'showAllColumn', name: '取消所有隐藏列', disabled: false }
            ]
          ]
        },
        body: {
          options: [
            [
              { code: 'expand', name: '展开节点', disabled: false },
              { code: 'contract', name: '收缩节点', disabled: false }
            ]
          ]
        },
        visibleMethod: ({ row, type, options }: any) => {
          const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
          if ($grid) {
            if (type === 'body') {
              options.forEach(list => {
                list.forEach(item => {
                  if (item.code === 'expand' || item.code === 'contract') {
                    if (row && row.hasChild) {
                      const isExpand = $grid.isTreeExpandByRow(row)
                      item.disabled = item.code === 'expand' ? isExpand : !isExpand
                    } else {
                      item.disabled = true
                    }
                  }
                })
              })
            }
          }
          return true
        }
      },
      editConfig: { trigger: 'click', mode: 'row', showStatus: true },
      columns: [
        { type: 'checkbox', width: 120, treeNode: true },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'size', title: '尺寸', editRender: {}, slots: { edit: 'size_edit' } },
        { field: 'type', title: '类型', editRender: {}, slots: { edit: 'type_edit' } },
        { field: 'date', title: '日期', editRender: {}, slots: { edit: 'date_edit' } }
      ],
      data: [
        { id: 10000, parentId: null, name: '张三1', type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01', hasChild: true },
        { id: 24300, parentId: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01', hasChild: true },
        { id: 20045, parentId: 24300, name: '赵六4', type: 'html', size: 600, date: '2021-04-01' },
        { id: 10053, parentId: 24300, name: '张三5', type: 'avi', size: 0, date: '2021-04-01', hasChild: true },
        { id: 24330, parentId: 10053, name: '李四6', type: 'txt', size: 25, date: '2021-10-01' },
        { id: 21011, parentId: 10053, name: '王五7', type: 'pdf', size: 512, date: '2020-01-01' },
        { id: 22200, parentId: 10053, name: '赵六8', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23666, parentId: null, name: '张三9', type: 'xlsx', size: 2048, date: '2020-11-01', hasChild: true },
        { id: 23677, parentId: 23666, name: '李四10', type: 'js', size: 1024, date: '2021-06-01', hasChild: true },
        { id: 23671, parentId: 23677, name: '王五11', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23672, parentId: 23677, name: '赵六12', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23688, parentId: 23666, name: '张三13', type: 'js', size: 1024, date: '2021-06-01', hasChild: true },
        { id: 23681, parentId: 23688, name: '李四14', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 23682, parentId: 23688, name: '王五15', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 24555, parentId: null, name: '赵六16', type: 'avi', size: 224, date: '2020-10-01', hasChild: true },
        { id: 24566, parentId: 24555, name: '张三17', type: 'js', size: 1024, date: '2021-06-01' },
        { id: 24577, parentId: 24555, name: '李四18', type: 'js', size: 1024, date: '2021-06-01' }
      ]
    }

    return {
      gridOptions
    }
  },
  mounted () {
    this.$nextTick(() => {
      // 将表格和工具栏进行关联
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      const $toolbar = this.$refs.toolbarRef as VxeToolbarInstance
      if ($grid && $toolbar) {
        $grid.connect($toolbar)
      }
    })
  },
  methods: {
    menuClickEvent ({ menu, row, column }: any) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        switch (menu.code) {
          case 'hideCurrColumn':
            $grid.hideColumn(column)
            break
          case 'showAllColumn':
            $grid.resetColumn()
            break
          case 'expand':
            $grid.setTreeExpand(row, true)
            break
          case 'contract':
            $grid.setTreeExpand(row, false)
            break
        }
      }
    }
  }
})
</script>
