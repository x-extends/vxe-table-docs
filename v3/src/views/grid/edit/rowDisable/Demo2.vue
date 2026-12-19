<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @edit-activated="editActivatedEvent">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" :disabled="disabledName"></vxe-input>
      </template>
      <template #sex_edit="{ row }">
        <vxe-input v-model="row.sex" :disabled="disabledSex"></vxe-input>
      </template>
      <template #age_edit="{ row }">
        <vxe-number-input v-model="row.age" type="integer" :disabled="disabledAge"></vxe-number-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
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
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'sex', title: '性别', editRender: {}, slots: { edit: 'sex_edit' } },
        { field: 'age', title: '年龄', editRender: {}, slots: { edit: 'age_edit' } },
        { field: 'address', title: '地址', editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: 'x1111', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ]
    }

    return {
      disabledName: false,
      disabledSex: false,
      disabledAge: false,
      gridOptions
    }
  },
  methods: {
    editActivatedEvent ({ row }) {
      // name 为 'x' 开头的列禁止编辑
      this.disabledName = (row.name || '').indexOf('x') === 0
      // age 小于 27 的列禁止编辑
      this.disabledAge = row.age < 27
      // sex 值编辑为 1 的列禁止编辑
      this.disabledSex = row.sex === '女'
    }
  }
})
</script>
