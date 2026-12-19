<template>
  <div>
    <p>
      <vxe-button status="primary" @click="insertEvent(false)">选择文件</vxe-button>
      <vxe-button status="primary" @click="insertEvent(true)">选择多个</vxe-button>
      <vxe-button @click="removeSelectEvent">删除选中</vxe-button>
      <vxe-button @click="getInsertEvent">保存</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #name_edit="{ row }">
        <input v-model="row.name" type="text">
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  name: string
  size: number
  type: string
  date: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 400,
      editConfig: { trigger: 'click', mode: 'cell' },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 60 },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'type', title: '类型' },
        { field: 'size', title: '尺寸' },
        { field: 'date', title: '日期' }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  methods: {
    async insertEvent (isMultiple: boolean) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const { files } = await $grid.readFile({ multiple: isMultiple })
        const records: RowVO[] = Array.from(files).map(file => {
          const ns = file.name.split('.')
          const name = ns.slice(0, ns.length - 1).join('')
          const type = ns[ns.length - 1]
          return {
            name: name,
            size: file.size,
            type: type,
            date: XEUtils.toDateString(new Date())
          }
        })
        $grid.insert(records)
      }
    },
    removeSelectEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.removeCheckboxRow()
      }
    },
    getInsertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const insertRecords = $grid.getInsertRecords()
        VxeUI.modal.alert(insertRecords.length)
      }
    }
  }
})
</script>
