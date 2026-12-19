<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #imgDefault>
        <vxe-image src="https://vxeui.com/resource/img/546.gif" height="100"></vxe-image>
      </template>

      <template #infoDefault="{ row }">
        <div class="label-ellipsis">{{ row.name }}</div>
        <div class="label-ellipsis">{{ row.age }}</div>
        <div class="label-ellipsis">{{ row.address }}</div>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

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
      height: 500,
      showOverflow: true,
      columnConfig: {
        resizable: true
      },
      cellConfig: {
        height: 120
      },
      columns: [
        { type: 'seq', title: '序号', width: 100 },
        { title: '图片', width: 140, align: 'center', slots: { default: 'imgDefault' } },
        { title: '基本信息', slots: { default: 'infoDefault' } },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'address', title: '地址', width: 200 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
