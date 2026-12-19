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
        { label: '男', value: '男' },
        { label: '女', value: '女' }
      ]
    }

    const sexListFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeSelect',
      props: {
        multiple: true,
        clearable: true
      },
      options: [
        { label: '男', value: '男' },
        { label: '女', value: '女' }
      ]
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
        { field: 'sex', title: '下拉单选', width: 200, filterRender: sexFilterRender },
        { field: 'sexList', title: '下拉多选', width: 200, filterRender: sexListFilterRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '', sexList: [] },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', sexList: ['男', '女'] },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', sexList: [] },
        { id: 10004, name: '赵六4', role: '开发工程师', sex: '男', sexList: [] },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '女', sexList: ['男'] },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '男', sexList: ['男'] },
        { id: 10007, name: '王五7', role: '产品经理', sex: '女', sexList: ['男', '女'] },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', sexList: [] }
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
