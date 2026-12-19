<template>
  <div>
    <p>
      <vxe-button @click="insertEvent">新增</vxe-button>
      <vxe-button @click="removeSelectEvent">删除选中</vxe-button>
      <vxe-button @click="saveEvent">保存</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #role_edit="{ row }">
        <vxe-input v-model="row.role" type="text" placeholder="请输入角色"></vxe-input>
      </template>
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text" placeholder="请输入名称"></vxe-input>
      </template>
      <template #address_edit="{ row }">
        <vxe-input v-model="row.address" type="text" placeholder="请输入地址"></vxe-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  sex2: string[]
  num1: number
  age: number
  address: string
  date12: string
  date13: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      height: 500,
      // 通用行合并函数（将多行相同字段的数据合并为一行）
      spanMethod ({ row, _rowIndex, column, visibleData }) {
        const fields = ['role']
        const cellValue = row[column.field]
        if (cellValue && fields.includes(column.field)) {
          const prevRow = visibleData[_rowIndex - 1]
          let nextRow = visibleData[_rowIndex + 1]
          if (prevRow && prevRow[column.field] === cellValue) {
            return { rowspan: 0, colspan: 0 }
          } else {
            let countRowspan = 1
            while (nextRow && nextRow[column.field] === cellValue) {
              nextRow = visibleData[++countRowspan + _rowIndex]
            }
            if (countRowspan > 1) {
              return { rowspan: countRowspan, colspan: 1 }
            }
          }
        }
      },
      editRules: {
        role: [
          { required: true, message: '角色值必须填写' }
        ],
        name: [
          { required: true, message: '名称必须填写' }
        ],
        address: [
          { required: true, message: '地址必须填写' }
        ]
      },
      editConfig: { trigger: 'click', mode: 'cell' },
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'role', title: '岗位', editRender: {}, slots: { edit: 'role_edit' } },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'address', title: '地址', editRender: {}, slots: { edit: 'address_edit' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '设计师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '深圳市南山区', date12: '2020-09-10', date13: '' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['0'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '测试工程师', sex: '1', sex2: ['1'], num1: 18, age: 26, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '测试工程师', sex: '1', sex2: ['1'], num1: 35, age: 28, address: '北京市朝阳区', date12: '', date13: '2020-09-04' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '1', sex2: ['1'], num1: 11, age: 24, address: '北京市朝阳区', date12: '2020-08-10', date13: '2020-04-22' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '0', sex2: ['1'], num1: 30, age: 21, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10009, name: '张三9', nickname: 'T9', role: '开发工程师', sex: '1', sex2: ['0'], num1: 25, age: 31, address: '广州市天河区', date12: '', date13: '2020-04-10' },
        { id: 100010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '1', sex2: ['1'], num1: 30, age: 29, address: '北京市朝阳区', date12: '2020-04-18', date13: '2020-04-10' },
        { id: 100011, name: '王五11', nickname: 'T11', role: '测试工程师', sex: '0', sex2: ['1'], num1: 33, age: 30, address: '深圳市南山区', date12: '', date13: '' },
        { id: 100012, name: '赵六12', nickname: 'T12', role: '设计师', sex: '1', sex2: ['1'], num1: 22, age: 20, address: '广州市天河区', date12: '', date13: '2020-04-11' },
        { id: 100013, name: '张三13', nickname: 'T13', role: '设计师', sex: '1', sex2: ['1'], num1: 19, age: 34, address: '北京市朝阳区', date12: '', date13: '2020-01-10' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    async insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const record = {}
        const { row: newRow } = await $grid.insert(record)
        $grid.setEditCell(newRow, 'role')
      }
    },
    removeSelectEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.removeCheckboxRow()
      }
    },
    async saveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const body = $grid.getRecordset()
        const { insertRecords, removeRecords, updateRecords } = body
        if (insertRecords.length || removeRecords.length || updateRecords.length) {
          const errMap = await $grid.validate()
          if (errMap) {
            VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
          } else {
            VxeUI.modal.message({ content: '保存成功！', status: 'success' })
          }
        } else {
          VxeUI.modal.message({ content: '数据未改动！', status: 'warning' })
        }
      }
    }
  }
})
</script>
