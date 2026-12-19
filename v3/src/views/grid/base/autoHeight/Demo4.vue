<template>
  <div>
    <p>
      <vxe-button @click="tableHeight = 300">高300px</vxe-button>
      <vxe-button @click="tableHeight = 500">高500px</vxe-button>
      <vxe-button @click="tableHeight = 800">高800px</vxe-button>
    </p>

    <vxe-tabs padding :height="tableHeight">
      <vxe-tab-pane title="页签1" name="1">
        <vxe-grid v-bind="gridOptions1"></vxe-grid>
      </vxe-tab-pane>
      <vxe-tab-pane title="页签2" name="2">
        <vxe-grid v-bind="gridOptions2"></vxe-grid>
      </vxe-tab-pane>
      <vxe-tab-pane title="页签3" name="3">
        <vxe-grid v-bind="gridOptions3"></vxe-grid>
      </vxe-tab-pane>
    </vxe-tabs>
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
    const gridOptions1: VxeGridProps<RowVO> = {
      border: true,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    const gridOptions2: VxeGridProps<RowVO> = {
      border: true,
      columns: [
        { type: 'checkbox', width: 70 },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    const gridOptions3: VxeGridProps<RowVO> = {
      border: true,
      columns: [
        { type: 'radio', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      tableHeight: 200,
      gridOptions1,
      gridOptions2,
      gridOptions3
    }
  }
})
</script>
