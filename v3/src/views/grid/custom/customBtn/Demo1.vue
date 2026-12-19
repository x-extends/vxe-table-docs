<template>
  <div>
    <vxe-button status="primary" @click="openCustomEvent">打开个性化设置</vxe-button>
    <vxe-button @click="closeCustomEvent">关闭个性化设置</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #ageHeader="{ column }">
        <span>{{ column.title }}</span>
        <vxe-button mode="text" icon="vxe-icon-setting-fill" @click="openCustomEvent"></vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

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
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄', slots: { header: 'ageHeader' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    openCustomEvent () {
      const $table = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($table) {
        $table.openCustom()
      }
    },
    closeCustomEvent () {
      const $table = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($table) {
        $table.closeCustom()
      }
    }
  }
})
</script>
