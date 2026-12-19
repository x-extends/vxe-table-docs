<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  region: string
  regionList: string[]
}

export default Vue.extend({
  data () {
    const regionFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeTreeSelect',
      props: {
        showRadio: true,
        clearable: true
      },
      options: []
    }

    const regionCellRRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatTreeSelect',
      options: []
    }

    const regionListFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeTreeSelect',
      props: {
        multiple: true,
        showCheckbox: true,
        clearable: true
      },
      options: []
    }

    const regionListCellRRender: VxeColumnPropTypes.CellRender = {
      name: 'FormatTreeSelect',
      options: []
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'region', title: '下拉树单选', width: 200, filterRender: regionFilterRender, cellRender: regionCellRRender },
        { field: 'regionList', title: '下拉树多选', width: 200, filterRender: regionListFilterRender, cellRender: regionListCellRRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', region: '1-1', regionList: ['1-1', '1-2'] },
        { id: 10002, name: '李四2', role: '测试工程师', region: '1', regionList: ['1-2', '2-1'] },
        { id: 10003, name: '王五3', role: '产品经理', region: '2-2', regionList: ['2-2'] }
      ]
    }

    return {
      regionFilterRender,
      regionCellRRender,
      regionListFilterRender,
      regionListCellRRender,
      gridOptions
    }
  },
  mounted () {
    this.loadOptions()
  },
  methods: {
    loadOptions () {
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
      this.regionFilterRender.options = regioData
      this.regionCellRRender.options = regioData
      this.regionListFilterRender.options = regioData
      this.regionListCellRRender.options = regioData
    }
  }
})
</script>
