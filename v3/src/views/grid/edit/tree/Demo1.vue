<template>
  <div>
    <vxe-button @click="insertEvent">新增</vxe-button>
    <vxe-button @click="getInsertEvent">获取新增</vxe-button>
    <vxe-button @click="getRemoveEvent">获取删除</vxe-button>
    <vxe-button @click="getUpdateEvent">获取修改</vxe-button>
    <vxe-button @click="searchMethod">刷新</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #size_edit="{ row }">
        <vxe-input v-model="row.size" mode="text"></vxe-input>
      </template>
      <template #date_edit="{ row }">
        <vxe-date-picker v-model="row.date" type="date" transfer></vxe-date-picker>
      </template>
      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="insertRow(row, 'current')">当前插入</vxe-button>
        <vxe-button mode="text" status="primary" @click="insertNextRow(row, 'current')">下一行插入</vxe-button>
        <vxe-button mode="text" status="primary" @click="insertRow(row, 'top')">节点顶部插入</vxe-button>
        <vxe-button mode="text" status="primary" @click="insertRow(row, 'bottom')">子节点尾部插入</vxe-button>
        <vxe-button mode="text" status="danger" @click="removeRow(row)">删除节点</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'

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
      showOverflow: true,
      keepSource: true,
      rowConfig: { keyField: 'id' },
      loading: false,
      treeConfig: { transform: true, rowField: 'id', parentField: 'parentId' },
      editConfig: { trigger: 'click', mode: 'row', showStatus: true },
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名', treeNode: true },
        { field: 'size', title: '尺寸', width: 100, editRender: {}, slots: { edit: 'size_edit' } },
        { field: 'date', title: '日期', editRender: {}, slots: { edit: 'date_edit' } },
        { title: '操作', width: 480, slots: { default: 'action' } }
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
    findList () {
      this.gridOptions.loading = true
      return new Promise(resolve => {
        setTimeout(() => {
          this.gridOptions.data = [
            { id: 10000, parentId: null, name: 'vxe-table test abc1', type: 'mp3', size: 1024, date: '2020-08-01' },
            { id: 10050, parentId: null, name: '李四2', type: 'mp4', size: 0, date: '2021-04-01' },
            { id: 24300, parentId: 10050, name: '王五3', type: 'avi', size: 1024, date: '2020-03-01' },
            { id: 20045, parentId: 24300, name: 'vxe-table test abc4', type: 'html', size: 600, date: '2021-04-01' },
            { id: 10053, parentId: 24300, name: 'vxe-table test abc96', type: 'avi', size: 0, date: '2021-04-01' },
            { id: 24330, parentId: 10053, name: 'vxe-table test abc5', type: 'txt', size: 25, date: '2021-10-01' },
            { id: 21011, parentId: 10053, name: '李四6', type: 'pdf', size: 512, date: '2020-01-01' },
            { id: 22200, parentId: 10053, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 23666, parentId: null, name: '赵六8', type: 'xlsx', size: 2048, date: '2020-11-01' },
            { id: 23677, parentId: 23666, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 23671, parentId: 23677, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 23672, parentId: 23677, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 23688, parentId: 23666, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 23681, parentId: 23688, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 23682, parentId: 23688, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 24555, parentId: null, name: 'vxe-table test abc9', type: 'avi', size: 224, date: '2020-10-01' },
            { id: 24566, parentId: 24555, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' },
            { id: 24577, parentId: 24555, name: '王五7', type: 'js', size: 1024, date: '2021-06-01' }
          ]
          this.gridOptions.loading = false
          resolve(null)
        }, 300)
      })
    },
    searchMethod () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        // 清除所有状态
        $grid.clearAll()
        return this.findList()
      }
      return Promise.resolve()
    },
    async insertRow (currRow: RowVO, locat: string) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const date = new Date()
        // 如果 null 则插入到目标节点顶部
        // 如果 -1 则插入到目标节点底部
        // 如果 row 则有插入到效的目标节点该行的位置
        const rid = Date.now()
        if (locat === 'current') {
          const record = {
            name: `新数据${rid}`,
            id: rid,
            parentId: currRow.parentId, // 父节点必须与当前行一致
            date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
          }
          const { row: newRow } = await $grid.insertAt(record, currRow)
          await $grid.setEditRow(newRow) // 插入子节点
        } else if (locat === 'top') {
          const record = {
            name: `新数据${rid}`,
            id: rid,
            parentId: currRow.id, // 需要指定父节点，自动插入该节点中
            date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
          }
          const { row: newRow } = await $grid.insert(record)
          await $grid.setTreeExpand(currRow, true) // 将父节点展开
          await $grid.setEditRow(newRow) // 插入子节点
        } else if (locat === 'bottom') {
          const record = {
            name: `新数据${rid}`,
            id: rid,
            parentId: currRow.id, // 需要指定父节点，自动插入该节点中
            date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
          }
          const { row: newRow } = await $grid.insertAt(record, -1)
          await $grid.setTreeExpand(currRow, true) // 将父节点展开
          await $grid.setEditRow(newRow) // 插入子节点
        }
      }
    },
    async insertNextRow (currRow: RowVO, locat: string) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const date = new Date()
        // 如果 null 则插入到目标节点顶部
        // 如果 -1 则插入到目标节点底部
        // 如果 row 则有插入到效的目标节点该行的位置
        const rid = Date.now()
        if (locat === 'current') {
          const record = {
            name: `新数据${rid}`,
            id: rid,
            parentId: currRow.parentId, // 父节点必须与当前行一致
            date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
          }
          const { row: newRow } = await $grid.insertNextAt(record, currRow)
          await $grid.setEditRow(newRow) // 插入子节点
        }
      }
    },
    async removeRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        await $grid.remove(row)
      }
    },
    async insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const date = new Date()
        const rid = Date.now()
        const record = {
          name: `新数据${rid}`,
          id: rid,
          parentId: null,
          date: `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
        }
        const { row: newRow } = await $grid.insert(record)
        await $grid.setEditRow(newRow)
      }
    },
    getInsertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const insertRecords = $grid.getInsertRecords()
        VxeUI.modal.alert(`新增：${insertRecords.length}`)
      }
    },
    getRemoveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const removeRecords = $grid.getRemoveRecords()
        VxeUI.modal.alert(removeRecords.length)
      }
    },
    getUpdateEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const updateRecords = $grid.getUpdateRecords()
        VxeUI.modal.alert(`更新：${updateRecords.length}`)
      }
    }
  }
})
</script>
