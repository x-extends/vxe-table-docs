<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200" :edit-render="{ name: 'VxeInput' }"></vxe-column>
      <vxe-column field="sex" title="下拉框单选" width="200" :edit-render="sexEditRender"></vxe-column>
      <vxe-column field="sexList" title="下拉多选" width="200" :edit-render="sexListEditRender"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'
import type { VxeSelectProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  sexList: string[]
  type: string
  typeList: string[]
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: 'role2', sex: '', sexList: [], type: '', typeList: [] },
      { id: 10002, name: '李四2', role: 'role10', sex: '女', sexList: ['男', '女'], type: '2-1', typeList: ['1-2', '2-1'] },
      { id: 10003, name: '王五3', role: 'role200', sex: '男', sexList: [], type: '', typeList: [] }
    ]

    const sexEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      options: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ]
    }

    const sexListEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      props: {
        multiple: true,
        filterable: true
      },
      options: [],
      optionProps: {
        label: 'name',
        value: 'code'
      }
    }

    return {
      tableData,
      sexEditRender,
      sexListEditRender
    }
  },
  created () {
    // 模拟后端接口
    setTimeout(() => {
      this.sexListEditRender.options = [
        { name: '女', code: '女' },
        { name: '男', code: '男' }
      ]
    }, 300)
  }
})
</script>
