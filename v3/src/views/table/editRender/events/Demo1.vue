<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="editConfig"
      :data="tableData"
      @edit-activated="editActivatedEvent"
      @edit-closed="editClosedEvent">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="nameEditRender"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="sexEditRender"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="ageEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes, VxeTablePropTypes } from 'vxe-table'
import { VxeSelectProps, VxeNumberInputProps } from 'vxe-pc-ui'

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
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const editConfig: VxeTablePropTypes.EditConfig = {
      trigger: 'click',
      mode: 'cell'
    }

    const nameEditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'input',
      events: {
        input (cellParams) {
          const { row, column } = cellParams
          console.log('name', row[column.field])
        }
      }
    }

    const sexEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      options: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ],
      events: {
        change (cellParams, targetParams) {
          const { row, column } = cellParams
          console.log('sex', row[column.field])
          console.log('cellParams:', cellParams, 'targetParams:', targetParams)
        }
      }
    }

    const ageEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeNumberInputProps> = {
      name: 'VxeNumberInput',
      events: {
        change (cellParams, targetParams) {
          const { row, column } = cellParams
          console.log('age', row[column.field])
          console.log('cellParams:', cellParams, 'targetParams:', targetParams)
        }
      }
    }

    return {
      tableData,
      editConfig,
      nameEditRender,
      sexEditRender,
      ageEditRender
    }
  },
  methods: {
    editActivatedEvent ({ column }) {
      console.log(`激活编辑 field=${column.field}`)
    },
    editClosedEvent ({ column, row }) {
      console.log(`编辑结束 field=${column.field} 值=${row[column.field]}`)
    }
  }
})
</script>
