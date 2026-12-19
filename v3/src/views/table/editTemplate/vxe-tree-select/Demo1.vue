<template>
  <div>
    <vxe-table
      border
      show-overflow
      :edit-config="editConfig"
      :data="tableData">
      <vxe-column type="seq" width="60"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200" :edit-render="{autoFocus: 'input'}">
        <template #edit="{ row }">
          <vxe-input v-model="row.name"></vxe-input>
        </template>
      </vxe-column>
      <vxe-column field="region" title="下拉树单选" width="200" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-tree-select v-model="row.region" :options="regionOptions" show-radio></vxe-tree-select>
        </template>
        <template #default="{ row }">
          <span>{{ formatRegionLabel(row.region) }}</span>
        </template>
      </vxe-column>
      <vxe-column field="regionList" title="下拉树多选" width="200" :edit-render="{}">
        <template #edit="{ row }">
          <vxe-tree-select v-model="row.regionList" :options="regionListOptions" multiple show-checkbox></vxe-tree-select>
        </template>
        <template #default="{ row }">
          <span>{{ formatRegionListLabel(row.regionList) }}</span>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTreeSelectPropTypes } from 'vxe-pc-ui'
import { VxeTablePropTypes } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  region: string
  regionList: string[]
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', region: '', regionList: [] },
      { id: 10002, name: '李四2', role: '测试工程师', region: '2-1', regionList: ['1-2', '2-1'] },
      { id: 10003, name: '王五3', role: '产品经理', region: '', regionList: [] }
    ]

    const editConfig: VxeTablePropTypes.EditConfig<RowVO> = {
      mode: 'row',
      trigger: 'click'
    }

    const regionOptions: VxeTreeSelectPropTypes.Options = [
      {
        label: '广东省',
        value: '1',
        children: [
          { label: '深圳市', value: '1-1' },
          { label: '广州市', value: '1-2' }
        ]
      },
      {
        label: '北京',
        value: '2',
        children: [
          { label: '东城区', value: '2-1' },
          { label: '西城区', value: '2-2' }
        ]
      }
    ]

    const regionListOptions: VxeTreeSelectPropTypes.Options = [
      {
        label: '广东省',
        value: '1',
        children: [
          { label: '深圳市', value: '1-1' },
          { label: '广州市', value: '1-2' }
        ]
      },
      {
        label: '北京',
        value: '2',
        children: [
          { label: '东城区', value: '2-1' },
          { label: '西城区', value: '2-2' }
        ]
      }
    ]

    return {
      tableData,
      editConfig,
      regionOptions,
      regionListOptions
    }
  },
  methods: {
    formatRegionLabel (val: string) {
      const rest = XEUtils.findTree(this.regionOptions, item => item.value === val, { children: 'children' })
      return rest ? rest.item.label : val
    },
    formatRegionListLabel (vals: string[]) {
      if (vals) {
        return vals.map(val => {
          const rest = XEUtils.findTree(this.regionListOptions, item => item.value === val, { children: 'children' })
          return rest ? rest.item.label : val
        }).join(',')
      }
      return ''
    }
  }
})
</script>
