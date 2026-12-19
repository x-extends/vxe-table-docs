<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'
import { VxeUI, VxeButtonPropTypes } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const downBtns: VxeButtonPropTypes.Options = [
      { name: '1', content: '下拉按钮1' },
      { name: '2', content: '下拉按钮2' },
      { name: '3', content: '下拉按钮3' }
    ]

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 300,
      rowConfig: {
        keyField: 'id'
      },
      columns: [],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师' },
        { id: 10002, name: '李四2', role: '测试工程师' },
        { id: 10003, name: '王五3', role: '产品经理' },
        { id: 10004, name: '赵六4', role: '产品经理' },
        { id: 10005, name: '张三5', role: '开发工程师' },
        { id: 10006, name: '李四6', role: '测试工程师' },
        { id: 10007, name: '王五7', role: '测试工程师' },
        { id: 10008, name: '赵六8', role: '开发工程师' },
        { id: 10009, name: '张三9', role: '开发工程师' },
        { id: 100010, name: '李四10', role: '产品经理' }
      ]
    }

    return {
      gridOptions,
      downBtns
    }
  },
  created () {
    this.gridOptions.columns = [
      { type: 'seq', width: 70 },
      { field: 'name', title: '姓名', minWidth: 200 },
      {
        title: '按钮1',
        width: 200,
        slots: {
          default: () => {
            return <span>
            <vxe-button mode="text" onClick={this.viewEvent}>查看</vxe-button>
            <vxe-button mode="text" status="error" onClick={this.delEvent}>删除</vxe-button>
            <vxe-button
              mode="text"
              content="更多"
              scopedSlots={
                {
                  dropdowns: () => {
                    return [
                      <vxe-button mode="text" onClick={this.downloadEvent}>下载</vxe-button>,
                      <vxe-button mode="text">导出数据</vxe-button>,
                      <vxe-button mode="text">导入数据</vxe-button>
                    ]
                  }
                }
              }>
            </vxe-button>
          </span>
          }
        }
      },
      {
        title: '按钮2',
        width: 140,
        slots: {
          default: ({ row }) => {
            return <vxe-button mode="text" content="配置式下拉" options={this.downBtns} onDropdownClick={(params) => this.dropdownClickEvent(params, row)}></vxe-button>
          }
        }
      }
    ]
  },
  methods: {
    dropdownClickEvent (params, row) {
      VxeUI.modal.message({
        content: `点击了 ${params.name} id=${row.id}`,
        status: 'success'
      })
    },
    viewEvent () {
      VxeUI.modal.message({
        content: '点击了查看',
        status: 'success'
      })
    },
    delEvent () {
      VxeUI.modal.confirm({
        title: '操作提示',
        content: '请您确认是否删除？'
      })
    },
    downloadEvent () {
      VxeUI.modal.message({
        content: '点击了下载',
        status: 'success'
      })
    }
  }
})
</script>
