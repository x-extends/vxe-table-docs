<template>
  <div>
    <vxe-grid ref="mainGridRef" v-bind="gridOptions">
      <template #expand_content="{ row }">
        <div class="expand-wrapper">
          <vxe-grid v-bind="childGridOptions" :data="row.childList"></vxe-grid>
        </div>
      </template>

      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="selectSubList(row)">选择（{{ row.childList ? row.childList.length : 0 }}）</vxe-button>
      </template>
    </vxe-grid>

    <vxe-modal
      resize
      show-footer
      show-confirm-button
      show-cancel-button
      v-model="showPopup"
      title="请选择"
      height="400"
      width="800"
      @confirm="confirmSubEvent">
      <vxe-grid ref="subGridRef" v-bind="modalGridOptions"></vxe-grid>
    </vxe-modal>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  childList?: RowVO[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { type: 'expand', width: 60, slots: { content: 'expand_content' } },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'action', title: '操作', width: 100, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', childList: [] },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', childList: [] },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', childList: [] },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', childList: [] }
      ]
    }

    const childGridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 200,
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ]
    }

    const modalGridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: '100%',
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', childList: [] },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 46, address: '上海市浦东新区', childList: [] },
        { id: 10006, name: '李四6', role: '产品经理', sex: '男', age: 36, address: '上海市浦东新区', childList: [] }
      ]
    }

    return {
      gridOptions,
      childGridOptions,
      modalGridOptions,
      showPopup: false,
      selectRow: null as RowVO | null
    }
  },
  methods: {
    selectSubList (row: RowVO) {
      this.showPopup = true
      this.selectRow = row
    },
    confirmSubEvent () {
      const row = this.selectRow
      if (row) {
        const $subGrid = this.$refs.subGridRef as VxeGridInstance<RowVO>
        if ($subGrid) {
          const selectRecords = $subGrid.getCheckboxRecords()
          row.childList = selectRecords
          VxeUI.modal.message({
            content: `已选择 ${selectRecords.length} 条`,
            status: 'success'
          })
          $subGrid.clearCheckboxRow()
        }
        // 选择后自动展开子表
        const $mainGrid = this.$refs.mainGridRef as VxeGridInstance<RowVO>
        if ($mainGrid) {
          $mainGrid.setRowExpand(row, true)
        }
      }
    }
  }
})
</script>

<style lang="scss" scoped>
.expand-wrapper {
  padding: 16px;
}
</style>
