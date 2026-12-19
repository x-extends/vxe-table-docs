<template>
  <div>
    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
      @custom="customEvent"
      @toolbar-button-click="toolbarButtonClickEvent"
      @toolbar-tool-click="toolbarToolClickEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      keepSource: true,
      showOverflow: true,
      id: 'toolbar_demo_1',
      height: 500,
      printConfig: {},
      importConfig: {},
      exportConfig: {},
      columnConfig: {
        resizable: true
      },
      customConfig: {
        storage: true
      },
      toolbarConfig: {
        // 方式1
        custom: true,
        buttons: [
          // 方式2
          { name: '自定义个性化设置按钮', code: 'custom', round: true, status: 'primary' }
        ],
        tools: [
          // 方式3
          { name: '自定义个性化设置按钮', code: 'custom', status: 'success' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        {
          title: '分类',
          field: 'group1',
          children: [
            { field: 'nickname', title: '昵称' },
            { field: 'role', title: '岗位' }
          ]
        },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '深圳市南山区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '深圳市南山区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    customEvent ({ type }) {
      console.log(type)
    },
    toolbarButtonClickEvent ({ code }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        switch (code) {
          case 'myInsert': {
            $grid.insert({
              name: 'xxx'
            })
            break
          }
          case 'mySave': {
            const { insertRecords, removeRecords, updateRecords } = $grid.getRecordset()
            VxeUI.modal.message({ content: `新增 ${insertRecords.length} 条，删除 ${removeRecords.length} 条，更新 ${updateRecords.length} 条`, status: 'success' })
            break
          }
          case 'myExport': {
            $grid.exportData({
              type: 'csv'
            })
            break
          }
        }
      }
    },
    toolbarToolClickEvent ({ code }) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        switch (code) {
          case 'myPrint': {
            $grid.print()
            break
          }
        }
      }
    }
  }
})
</script>
