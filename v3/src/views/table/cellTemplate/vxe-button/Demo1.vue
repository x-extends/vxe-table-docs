<template>
  <div>
    <vxe-table
      border
      show-overflow
      height="300"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="action1" title="按钮1" width="200">
        <template #default>
          <vxe-button mode="text" @click="viewEvent">查看</vxe-button>
          <vxe-button mode="text" status="error" @click="delEvent">删除</vxe-button>
          <vxe-button mode="text" content="更多">
            <template #dropdowns>
              <vxe-button mode="text" @click="downloadEvent">下载</vxe-button>
              <vxe-button mode="text">导出数据</vxe-button>
              <vxe-button mode="text">导入数据</vxe-button>
            </template>
          </vxe-button>
        </template>
      </vxe-column>
      <vxe-column field="action2" title="按钮2" width="120">
        <template #default="{ row }">
          <vxe-button mode="text" content="配置式下拉" trigger="click" :options="downBtns" @dropdown-click="dropdownClickEvent($event, row)"></vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeButtonPropTypes } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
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

    const downBtns: VxeButtonPropTypes.Options = [
      { name: '1', content: '下拉按钮1' },
      { name: '2', content: '下拉按钮2' },
      { name: '3', content: '下拉按钮3' }
    ]

    return {
      tableData,
      downBtns
    }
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
