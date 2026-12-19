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
    const sexEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      options: [
        { label: '女', value: '女' },
        { label: '男', value: '男' }
      ],
      events: {
        change (cellParams, eventParams) {
          const { row, column } = cellParams
          console.log('change', row, column.field, eventParams.value)
        }
      }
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
        { field: 'sex', title: '下拉单选', width: 200, editRender: sexEditRender },
        { field: 'sexList', title: '下拉多选', width: 200, editRender: sexListEditRender }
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
      sexEditRender,
      sexListEditRender
    }
  },
  created () {
    this.loadSexList()
  },
  methods: {
    // 模拟后端接口
    loadSexList () {
      setTimeout(() => {
        this.sexListEditRender.options = [
          { name: '女', code: '女' },
          { name: '男', code: '男' }
        ]
      }, 300)
    }
  }
})
</script>
