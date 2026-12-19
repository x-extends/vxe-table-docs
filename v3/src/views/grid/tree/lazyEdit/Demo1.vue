<template>
  <div>
    <p>
      <vxe-button @click="insertEvent">第二行插入子节点</vxe-button>
      <vxe-button @click="getUpdateEvent">获取修改</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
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
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number | null
  date: string
  hasChild?: boolean
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      rowConfig: { keyField: 'id' },
      columnConfig: { resizable: true },
      editConfig: { trigger: 'click', mode: 'row', showStatus: true },
      treeConfig: {
        lazy: true,
        transform: true,
        hasChild: 'hasChild',
        loadMethod ({ row }) {
          // 异步加载子节点
          return new Promise(resolve => {
            setTimeout(() => {
              const childs = [
                { id: row.id + 100000, parentId: row.id, name: row.name + '张三45', type: 'mp4', size: null, date: '2021-10-03', hasChild: true },
                { id: row.id + 150000, parentId: row.id, name: row.name + '赵六56', type: 'mp3', size: null, date: '2021-07-09', hasChild: false }
              ]
              resolve(childs)
            }, 500)
          })
        }
      },
      columns: [
        { field: 'name', title: '姓名', width: 260, treeNode: true, editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'size', title: '尺寸', editRender: {}, slots: { edit: 'size_edit' } },
        { field: 'type', title: '类型', editRender: {}, slots: { edit: 'type_edit' } },
        { field: 'date', title: '日期', editRender: {}, slots: { edit: 'date_edit' } }
      ],
      data: [
        { id: 10000, parentId: null, name: 'test abc1', type: 'mp3', size: 1024, date: '2020-08-01' },
        { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: null, date: '2021-04-01', hasChild: true },
        { id: 23666, parentId: null, name: '王五23', type: 'mp4', size: null, date: '2021-01-02', hasChild: true },
        { id: 24555, parentId: null, name: 'test abc9', type: 'avi', size: 224, date: '2020-10-01' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const id = Date.now()
        const record = {
          id: id,
          parentId: 10050,
          name: `name ${id}`,
          type: 'mp4',
          size: 1024,
          date: '2020-08-01'
        }
        $grid.insert(record)
      }
    },
    getUpdateEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const updateRecords = $grid.getUpdateRecords()
        VxeUI.modal.alert(updateRecords.length)
      }
    }
  }
})
</script>
