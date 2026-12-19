<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'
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
    const typeEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      optionGroups: [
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

    const typeListEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      props: {
        multiple: true
      },
      optionGroups: [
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

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 300,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 200, editRender: { name: 'VxeInput' } },
        { field: 'type', title: '下拉分组单选', width: 200, editRender: typeEditRender },
        { field: 'typeList', title: '下拉分组多选', width: 200, editRender: typeListEditRender }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '', sexList: [], type: '', typeList: [] },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', sexList: ['男', '女'], type: '2-1', typeList: ['1-2', '2-1'] },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', sexList: [], type: '', typeList: [] },
        { id: 10004, name: '赵六4', role: '开发工程师', sex: '男', sexList: [], type: '', typeList: [] },
        { id: 10005, name: '张三5', role: '测试工程师', sex: '女', sexList: ['男'], type: '2-1', typeList: ['1-2', '2-1'] },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '男', sexList: ['男'], type: '2-1', typeList: ['1-2', '2-1'] },
        { id: 10007, name: '王五7', role: '产品经理', sex: '女', sexList: ['男', '女'], type: '', typeList: [] },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '女', sexList: [], type: '', typeList: ['1-2', '2-1'] }
      ]
    }

    return {
      gridOptions,
      typeEditRender,
      typeListEditRender
    }
  }
})
</script>
