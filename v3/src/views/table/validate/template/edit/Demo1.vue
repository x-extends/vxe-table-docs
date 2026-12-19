<template>
  <div>
    <div>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
    </div>

    <vxe-table
      border
      show-overflow
      keep-source
      height="300"
      ref="tableRef"
      :data="tableData"
      :edit-rules="validRules"
      :edit-config="{trigger: 'click', mode: 'row', showStatus: true}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{}">
        <template #edit="slotParams">
          <vxe-input v-model="slotParams.row.name" @change="changeEditEvent(slotParams)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="role" title="岗位" :edit-render="{}">
        <template #edit="slotParams">
          <vxe-input v-model="slotParams.row.role" clearable @change="changeEditEvent(slotParams)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{}">
        <template #edit="slotParams">
          <vxe-select v-model="slotParams.row.sex" :options="sexOptions" clearable @change="changeEditEvent(slotParams)"></vxe-select>
        </template>
        <template #default="{ row }">
          <span>{{ formatSexLabel(row.sex) }}</span>
        </template>
      </vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{}">
        <template #edit="slotParams">
          <vxe-input v-model="slotParams.row.age" @change="changeEditEvent(slotParams)"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="date" title="日期" :edit-render="{}">
        <template #edit="slotParams">
          <vxe-date-picker v-model="slotParams.row.date" @change="changeEditEvent(slotParams)"></vxe-date-picker>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '', role: '', sex: '1', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
    ]

    const validRules: VxeTablePropTypes.EditRules<RowVO> = {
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
    }

    const sexOptions = [
      { label: '女', value: '0' },
      { label: '男', value: '1' }
    ]

    return {
      tableData,
      validRules,
      sexOptions
    }
  },
  methods: {
    formatSexLabel (cellValue: string) {
      const item = this.sexOptions.find(item => item.value === cellValue)
      return item ? item.label : cellValue
    },
    changeEditEvent (slotParams: any) {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        $table.updateStatus(slotParams)
      }
    },
    async validEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const errMap = await $table.validate()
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
