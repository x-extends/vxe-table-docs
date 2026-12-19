<template>
  <div>
    <div>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
    </div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #nameEdit="slotParams">
        <vxe-input v-model="slotParams.row.name" @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #roleRole="slotParams">
        <vxe-input v-model="slotParams.row.role" clearable @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #sexEdit="slotParams">
        <vxe-select v-model="slotParams.row.sex" :options="sexOptions" clearable @change="changeEditEvent(slotParams)"></vxe-select>
      </template>
      <template #sexDefault="{ row }">
        <span>{{ formatSexLabel(row.sex) }}</span>
      </template>
      <template #ageEdit="slotParams">
        <vxe-input v-model="slotParams.row.age" @change="changeEditEvent(slotParams)"></vxe-input>
      </template>
      <template #dateEdit="slotParams">
        <vxe-date-picker v-model="slotParams.row.date" @change="changeEditEvent(slotParams)"></vxe-date-picker>
      </template>
    </vxe-grid>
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
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      height: 400,
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      editRules: {
        name: [
          { required: true, message: '必须填写' }
        ],
        role: [
          { required: true, message: '必须填写' }
        ],
        sex: [
          { required: true, message: '必须填写' }
        ],
        age: [
          { required: true, message: '必须填写' }
        ],
        date: [
          { required: true, message: '必须填写' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'nameEdit' } },
        { field: 'role', title: '岗位', editRender: {}, slots: { edit: 'roleRole' } },
        { field: 'sex', title: '性别', editRender: {}, slots: { edit: 'sexEdit', default: 'sexDefault' } },
        { field: 'age', title: '年龄', editRender: {}, slots: { edit: 'ageEdit' } },
        { field: 'date', title: '日期', editRender: {}, slots: { edit: 'dateEdit' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '', role: '', sex: '1', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
      ]
    }

    const sexOptions = [
      { label: '女', value: '0' },
      { label: '男', value: '1' }
    ]

    return {
      gridOptions,
      sexOptions
    }
  },
  methods: {
    formatSexLabel (cellValue: string) {
      const item = this.sexOptions.find(item => item.value === cellValue)
      return item ? item.label : cellValue
    },
    changeEditEvent (slotParams: any) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.updateStatus(slotParams)
      }
    },
    async validEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const errMap = await $grid.validate()
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    }
  }
})
</script>
