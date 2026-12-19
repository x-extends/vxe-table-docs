<template>
  <div>
    <vxe-button status="primary" @click="addEvent">新增</vxe-button>
    <vxe-button status="success" @click="validEvent">校验变动数据</vxe-button>
    <vxe-button status="success" @click="fullValidEvent">校验全量数据</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #name_default="slotParams">
        <span v-if="slotParams.row.isDisabled">{{ slotParams.row.name }}</span>
        <vxe-input v-else v-model="slotParams.row.name" @change="changeEditEvent(slotParams)"></vxe-input>
      </template>

      <template #sex_default="slotParams">
        <span v-if="slotParams.row.isDisabled">{{ slotParams.row.sex }}</span>
        <vxe-select v-else v-model="slotParams.row.sex" :options="sexList" @change="changeEditEvent(slotParams)"></vxe-select>
      </template>

      <template #age_default="slotParams">
        <span v-if="slotParams.row.isDisabled">{{ slotParams.row.age }}</span>
        <vxe-input v-else v-model="slotParams.row.age" @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  isDisabled: boolean
}

const isRowDisableEdit = (row: RowVO) => {
  // 禁止编辑
  if (['产品经理', '设计师'].includes(row.role)) {
    return false
  }
  return true
}

export default Vue.extend({
  data () {
    const sexList = [
      { label: '男', value: '男' },
      { label: '女', value: '女' }
    ]

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'manual',
        mode: 'row',
        showStatus: true,
        beforeEditMethod ({ row }) {
          return isRowDisableEdit(row)
        }
      },
      validConfig: {
        msgMode: 'full'
      },
      editRules: {
        name: [
          { required: true, message: '必须填写' }
        ],
        sex: [
          { required: true, message: '必须填写' }
        ]
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' }, slots: { default: 'name_default' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeSelect', options: sexList }, slots: { default: 'sex_default' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' }, slots: { default: 'age_default' } }
      ],
      data: []
    }

    return {
      gridOptions,
      sexList
    }
  },
  created () {
    this.loadList()
  },
  methods: {
    loadList () {
      // 模拟后端接口
      this.gridOptions.loading = true
      setTimeout(() => {
        const list: RowVO[] = [
          { id: 10001, name: '', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', isDisabled: false },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '', age: 22, address: '广州市天河区', isDisabled: false },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', isDisabled: false },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', isDisabled: false }
        ]
        list.forEach(row => {
          row.isDisabled = !isRowDisableEdit(row)
        })
        this.gridOptions.data = list
        this.gridOptions.loading = false
      }, 200)
    },
    async addEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const record = {}
      await $grid.insert(record)
    },
    async validEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const errMap = await $grid.fullValidate()
      if (errMap) {
        VxeUI.modal.message({
          status: 'error',
          content: '校验不通过！'
        })
        return
      }
      const updateRecords = $grid.getUpdateRecords()
      if (updateRecords.length > 0) {
        console.log('保存数据', updateRecords)
        this.loadList()
        VxeUI.modal.message({
          content: '保存成功',
          status: 'success'
        })
      } else {
        VxeUI.modal.message({
          content: '数据未改动',
          status: 'warning'
        })
      }
    },
    async fullValidEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if (!$grid) {
        return
      }
      const errMap = await $grid.fullValidate(true)
      if (errMap) {
        VxeUI.modal.message({
          status: 'error',
          content: '校验不通过！'
        })
        return
      }
      const updateRecords = $grid.getUpdateRecords()
      if (updateRecords.length > 0) {
        console.log('保存数据', updateRecords)
        this.loadList()
        VxeUI.modal.message({
          content: '保存成功',
          status: 'success'
        })
      } else {
        VxeUI.modal.message({
          content: '数据未改动',
          status: 'warning'
        })
      }
    },
    changeEditEvent (slotParams: any) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.updateStatus(slotParams)
      }
    }
  }
})
</script>
