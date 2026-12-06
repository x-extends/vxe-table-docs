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
  sex: string
  sexList: string[]
}

export default Vue.extend({
  data () {
    const sexFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeSelect',
      props: {
        clearable: true
      },
      options: [
        { label: 'Man', value: 'Man' },
        { label: 'Women', value: 'Women' }
      ]
    }

    const sexListFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeSelect',
      props: {
        multiple: true,
        clearable: true
      },
      options: [
        { label: 'Man', value: 'Man' },
        { label: 'Women', value: 'Women' }
      ]
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'name', title: 'Name' },
        { field: 'role', title: 'Role' },
        { field: 'sex', title: '下拉单选', width: 200, filterRender: sexFilterRender },
        { field: 'sexList', title: '下拉多选', width: 200, filterRender: sexListFilterRender }
      ],
      data: [
        { id: 10001, name: 'Test1', role: 'Develop', sex: '', sexList: [] },
        { id: 10002, name: 'Test2', role: 'Test', sex: 'Women', sexList: ['Man', 'Women'] },
        { id: 10003, name: 'Test3', role: 'PM', sex: 'Man', sexList: [] },
        { id: 10004, name: 'Test4', role: 'Develop', sex: 'Man', sexList: [] },
        { id: 10005, name: 'Test5', role: 'Test', sex: 'Women', sexList: ['Man'] },
        { id: 10006, name: 'Test6', role: 'Develop', sex: 'Man', sexList: ['Man'] },
        { id: 10007, name: 'Test7', role: 'PM', sex: 'Women', sexList: ['Man', 'Women'] },
        { id: 10008, name: 'Test8', role: 'Develop', sex: 'Women', sexList: [] }
      ]
    }

    return {
      sexFilterRender,
      sexListFilterRender,
      gridOptions
    }
  }
})
</script>
