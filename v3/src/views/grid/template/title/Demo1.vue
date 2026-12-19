<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #group1Title>
        <span style="color: blue;">分组：Group1</span>
      </template>
      <template #nameTitle>
        <span style="color: red;">Name</span>
      </template>
      <template #sexTitle>
        <span style="color: red;">Sex</span>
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
  num: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'group1',
          title: '分组1',
          children: [
            { field: 'name', title: '姓名', width: 200, sortable: true, slots: { title: 'nameTitle' } },
            {
              field: 'sex',
              title: '性别',
              sortable: true,
              filters: [
                { label: '男', value: '1' },
                { label: '女', value: '0' }
              ],
              slots: { title: 'sexTitle' }
            }
          ],
          slots: {
            title: 'group1Title'
          }
        },
        { field: 'num', title: '数量' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
