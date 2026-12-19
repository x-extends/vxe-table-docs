<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="{mode: 'row', trigger: 'click'}"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200" :edit-render="{ name: 'input' }"></vxe-column>
      <vxe-column field="sex" title="下拉框" width="200" :edit-render="sexEditRender"></vxe-column>
      <vxe-column field="type" title="下拉框分组" width="200" :edit-render="typeEditRender"> </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  type: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '', type: '' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', type: '2-1' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', type: '' }
    ]

    const sexEditRender: VxeColumnPropTypes.EditRender = {
      name: 'select',
      options: []
    }

    const typeEditRender: VxeColumnPropTypes.EditRender = {
      name: 'select',
      optionGroups: [
        {
          label: '',
          value: '0',
          options: [
            { label: '', value: '' }
          ]
        },
        {
          label: '分类1',
          value: '1',
          options: [
            { label: '跑步', value: '1-1' },
            { label: '游泳', value: '1-2' }
          ]
        },
        {
          label: '分类2',
          value: '2',
          options: [
            { label: '爬山', value: '2-1' },
            { label: '徒步', value: '2-2' }
          ]
        }
      ]
    }

    return {
      tableData,
      sexEditRender,
      typeEditRender
    }
  },
  created () {
    // 模拟后端接口
    setTimeout(() => {
      this.sexEditRender.options = [
        { label: '', value: '' },
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ]
    }, 300)
  }
})
</script>
