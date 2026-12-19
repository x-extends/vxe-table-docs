<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="nameEditRender"></vxe-column>
      <vxe-column field="role" title="岗位" :edit-render="roleEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeColumnPropTypes } from 'vxe-table'
import { VxeInputProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '女', address: '深圳市南山区' }
    ]

    const nameEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeInput'
    }

    const roleEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeInput',
      props: {
        clearable: true,
        showWordCount: true
      },
      events: {
        input (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('input', row, column.field, eventParams.value)
        }
      }
    }

    return {
      tableData,
      nameEditRender,
      roleEditRender
    }
  }
})
</script>
