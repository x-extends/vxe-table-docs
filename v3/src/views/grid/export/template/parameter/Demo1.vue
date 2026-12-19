<template>
  <div>
    <vxe-button @click="openEvent">高级导出</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #exportParameter="{ params }">
        <div>
          <vxe-checkbox v-model="params.isBorder">是否带边框</vxe-checkbox>
        </div>
        <div>
          <vxe-checkbox v-model="params.isHeader">是否导出表头</vxe-checkbox>
        </div>
        <div>
          <vxe-checkbox v-model="params.isFooter">是否导出表尾</vxe-checkbox>
        </div>
        <div>
          <vxe-checkbox v-model="params.isStyle">是否带样式</vxe-checkbox>
        </div>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      showFooter: true,
      exportConfig: {
        params: {
          isBorder: false,
          isHeader: true,
          isFooter: false,
          isStyle: false
        },
        slots: {
          parameter: 'exportParameter'
        }
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', sex: '666', age: '999' },
        { seq: '平均', sex: '888', age: '333' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    openEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.openExport()
      }
    }
  }
})
</script>
