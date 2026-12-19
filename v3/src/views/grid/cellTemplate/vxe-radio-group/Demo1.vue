<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #hobby1_default="{ row }">
        <vxe-radio-group v-model="row.hobby1" :options="hobbyOptions" disabled></vxe-radio-group>
      </template>
      <template #hobby2_default="{ row }">
        <vxe-radio-group v-model="row.hobby2" :options="hobbyOptions"></vxe-radio-group>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  hobby1: string
  hobby2: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200 },
        { field: 'hobby1', title: '只读', width: 300, slots: { default: 'hobby1_default' } },
        { field: 'hobby2', title: '编辑', width: 300, slots: { default: 'hobby2_default' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', hobby1: '', hobby2: '3' },
        { id: 10002, name: '李四2', role: '测试工程师', hobby1: '2', hobby2: '1' },
        { id: 10003, name: '王五3', role: '产品经理', hobby1: '1', hobby2: '' }
      ]
    }

    return {
      hobbyOptions: [
        { label: '爬山', value: '1' },
        { label: '游泳', value: '2' },
        { label: '干饭', value: '3' }
      ],
      gridOptions
    }
  }
})
</script>
