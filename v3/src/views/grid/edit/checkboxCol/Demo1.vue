<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #nameHeader="{ column }">
        <vxe-checkbox v-model="nameEditRender.enabled" :content="column.title"></vxe-checkbox>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeColumnPropTypes } from 'vxe-table'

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
    const nameEditRender: VxeColumnPropTypes.EditRender<RowVO> = {
      name: 'VxeInput',
      enabled: false
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: nameEditRender, slots: { header: 'nameHeader' } },
        { field: 'sex', title: '性别', editRender: { name: 'input' } },
        { field: 'age', title: '年龄', editRender: { name: 'input' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      nameEditRender
    }
  }
})
</script>
