<template>
  <div>
    <vxe-splitter height="600" :action-config="actionConfig" border padding>
      <vxe-splitter-panel width="200" min-width="100">
        <template #default>
          <vxe-tree v-bind="treeOptions" @current-change="currentChangeEvent"></vxe-tree>
        </template>
      </vxe-splitter-panel>

      <vxe-splitter-panel min-width="300">
        <template #default>
          <vxe-grid v-bind="gridOptions"></vxe-grid>
        </template>
      </vxe-splitter-panel>
    </vxe-splitter>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'
import { VxeTreeProps, VxeSplitPropTypes } from 'vxe-pc-ui'
import XEUtils from 'xe-utils'

interface NodeVO {
  title: string
  id: string
  parentId?: string | null
}

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const actionConfig: VxeSplitPropTypes.ActionConfig = {
      showPrevButton: true,
      showNextButton: true
    }

    const treeOptions: VxeTreeProps<NodeVO> = {
      transform: true,
      keyField: 'id',
      parentField: 'parentId',
      titleField: 'title',
      nodeConfig: {
        isHover: true,
        isCurrent: true
      },
      data: [
        { title: '节点2', id: '2', parentId: null },
        { title: '节点3', id: '3', parentId: null },
        { title: '节点3-1', id: '31', parentId: '3' },
        { title: '节点3-2', id: '32', parentId: '3' },
        { title: '节点3-2-1', id: '321', parentId: '32' },
        { title: '节点3-2-2', id: '322', parentId: '32' },
        { title: '节点3-3', id: '33', parentId: '3' },
        { title: '节点3-3-1', id: '331', parentId: '33' },
        { title: '节点3-3-2', id: '332', parentId: '33' },
        { title: '节点3-3-3', id: '333', parentId: '33' },
        { title: '节点3-4', id: '34', parentId: '3' },
        { title: '节点4', id: '4', parentId: null },
        { title: '节点4-1', id: '41', parentId: '4' },
        { title: '节点4-1-1', id: '411', parentId: '42' },
        { title: '节点4-1-2', id: '412', parentId: '42' },
        { title: '节点4-2', id: '42', parentId: '4' },
        { title: '节点4-3', id: '43', parentId: '4' },
        { title: '节点4-3-1', id: '431', parentId: '43' },
        { title: '节点4-3-2', id: '432', parentId: '43' },
        { title: '节点5', id: '5', parentId: null }
      ]
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      loading: false,
      showOverflow: true,
      height: '100%',
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: []
    }

    return {
      actionConfig,
      treeOptions,
      gridOptions
    }
  },
  created () {
    this.loadRightList()
  },
  methods: {
    loadRightList () {
      // 模拟后端接口
      this.gridOptions.loading = true
      setTimeout(() => {
        const list = [
          { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
          { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
          { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
          { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
          { id: 10005, name: '张三5', role: '产品经理', sex: '男', age: 44, address: '上海市浦东新区' },
          { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 28, address: '广州市天河区' },
          { id: 10007, name: '王五7', role: '产品经理', sex: '男', age: 46, address: '上海市浦东新区' },
          { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 38, address: '上海市浦东新区' }
        ]
        this.gridOptions.data = XEUtils.sample(list, XEUtils.random(1, 5))
        this.gridOptions.loading = false
      }, 200)
    },
    currentChangeEvent () {
      this.loadRightList()
    }
  }
})
</script>
