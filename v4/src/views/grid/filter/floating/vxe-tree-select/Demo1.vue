<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  region: string
  regionList: string[]
}

const regionFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'VxeTreeSelect',
  props: {
    showRadio: true,
    clearable: true
  },
  options: []
})

const regionCellRRender = reactive<VxeColumnPropTypes.CellRender>({
  name: 'FormatTreeSelect',
  options: []
})

const regionListFilterRender = reactive<VxeColumnPropTypes.FilterRender>({
  name: 'VxeTreeSelect',
  props: {
    multiple: true,
    showCheckbox: true,
    clearable: true
  },
  options: []
})

const regionListCellRRender = reactive<VxeColumnPropTypes.CellRender>({
  name: 'FormatTreeSelect',
  options: []
})

const gridOptions = reactive<VxeGridProps<RowVO>>({
  border: true,
  height: 400,
  floatingFilterConfig: {
    enabled: true
  },
  columns: [
    { field: 'name', title: 'Name' },
    { field: 'role', title: 'Role' },
    { field: 'region', title: '下拉树单选', width: 200, filterRender: regionFilterRender, cellRender: regionCellRRender },
    { field: 'regionList', title: '下拉树多选', width: 200, filterRender: regionListFilterRender, cellRender: regionListCellRRender }
  ],
  data: [
    { id: 10001, name: 'Test1', role: 'Develop', region: '1-1', regionList: ['1-1', '1-2'] },
    { id: 10002, name: 'Test2', role: 'Test', region: '1', regionList: ['1-2', '2-1'] },
    { id: 10003, name: 'Test3', role: 'PM', region: '2-2', regionList: ['2-2'] }
  ]
})

const loadOptions = () => {
  const regioData = [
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
  regionFilterRender.options = regioData
  regionCellRRender.options = regioData
  regionListFilterRender.options = regioData
  regionListCellRRender.options = regioData
}

loadOptions()
</script>
