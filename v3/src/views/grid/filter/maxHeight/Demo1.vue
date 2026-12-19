<template>
  <div>
    最大高度：
    <vxe-radio-group v-model="gridOptions.filterConfig.maxHeight">
      <vxe-radio-button :checked-value="200" content="200px"></vxe-radio-button>
      <vxe-radio-button :checked-value="300" content="300px"></vxe-radio-button>
      <vxe-radio-button :checked-value="500" content="500px"></vxe-radio-button>
    </vxe-radio-group>
    挂载到 body 中：<vxe-switch v-model="gridOptions.filterConfig.transfer"></vxe-switch>

    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeWithRequired } from 'vxe-table'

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
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'filterConfig'> = {
      border: true,
      height: 300,
      filterConfig: {
        maxHeight: 200
      },
      columns: [
        { field: 'id', title: 'ID' },
        {
          field: 'name',
          title: '姓名',
          filters: [
            { label: '张三1', value: '张三1' },
            { label: '李四2', value: '李四2' },
            { label: '王五3', value: '王五3' },
            { label: '赵六4', value: '赵六4' },
            { label: '张三5', value: '张三5' },
            { label: '李四6', value: '李四6' },
            { label: '王五7', value: '王五7' },
            { label: '赵六8', value: '赵六8' },
            { label: '张三9', value: '张三9' },
            { label: '李四10', value: '李四10' },
            { label: '王五11', value: '王五11' },
            { label: '赵六12', value: '赵六12' },
            { label: '张三13', value: '张三13' },
            { label: '李四14', value: '李四14' }
          ]
        },
        {
          field: 'sex',
          title: '性别',
          filterMultiple: false,
          filters: [
            { label: '男', value: '男' },
            { label: '女', value: '女' }
          ]
        },
        {
          field: 'age',
          title: '年龄',
          filters: [
            { label: '28', value: 28 },
            { label: '22', value: 22 },
            { label: '38', value: 38 }
          ]
        },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 54, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 44, address: '广州市天河区' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 52, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 34, address: '广州市天河区' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 24, address: '上海市浦东新区' },
        { id: 100010, name: '李四10', role: '测试工程师', sex: '女', age: 39, address: '上海市浦东新区' },
        { id: 100011, name: '赵六12', role: '产品经理', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 100012, name: '赵六12', role: '开发工程师', sex: '男', age: 44, address: '上海市浦东新区' },
        { id: 100013, name: '张三13', role: '开发工程师', sex: '女', age: 33, address: '上海市浦东新区' },
        { id: 100014, name: '李四14', role: '产品经理', sex: '男', age: 46, address: '上海市浦东新区' },
        { id: 100015, name: '王五15', role: '测试工程师', sex: '女', age: 39, address: '广州市天河区' },
        { id: 100016, name: '赵六16', role: '开发工程师', sex: '男', age: 24, address: '上海市浦东新区' },
        { id: 100017, name: '张三17', role: '测试工程师', sex: '女', age: 42, address: '上海市浦东新区' },
        { id: 100018, name: '李四18', role: '开发工程师', sex: '男', age: 24, address: '上海市浦东新区' },
        { id: 100019, name: '王五19', role: '产品经理', sex: '女', age: 51, address: '广州市天河区' },
        { id: 100020, name: '赵六20', role: '开发工程师', sex: '女', age: 49, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
