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
          title: 'Name',
          filters: [
            { label: 'Test1', value: 'Test1' },
            { label: 'Test2', value: 'Test2' },
            { label: 'Test3', value: 'Test3' },
            { label: 'Test4', value: 'Test4' },
            { label: 'Test5', value: 'Test5' },
            { label: 'Test6', value: 'Test6' },
            { label: 'Test7', value: 'Test7' },
            { label: 'Test8', value: 'Test8' },
            { label: 'Test9', value: 'Test9' },
            { label: 'Test10', value: 'Test10' },
            { label: 'Test11', value: 'Test11' },
            { label: 'Test12', value: 'Test12' },
            { label: 'Test13', value: 'Test13' },
            { label: 'Test14', value: 'Test14' }
          ]
        },
        {
          field: 'sex',
          title: 'Sex',
          filterMultiple: false,
          filters: [
            { label: 'Man', value: 'Man' },
            { label: 'Women', value: 'Women' }
          ]
        },
        {
          field: 'age',
          title: 'Age',
          filters: [
            { label: '28', value: 28 },
            { label: '22', value: 22 },
            { label: '38', value: 38 }
          ]
        },
        { field: 'address', title: 'Address' }
      ],
      data: [
        { id: 10001, name: 'Test1', role: 'Develop', sex: 'Women', age: 28, address: 'test abc' },
        { id: 10002, name: 'Test2', role: 'Test', sex: 'Man', age: 22, address: 'Guangzhou' },
        { id: 10003, name: 'Test3', role: 'PM', sex: 'Women', age: 32, address: 'Shanghai' },
        { id: 10004, name: 'Test4', role: 'Designer', sex: 'Man', age: 54, address: 'Shanghai' },
        { id: 10005, name: 'Test5', role: 'Develop', sex: 'Man', age: 44, address: 'Guangzhou' },
        { id: 10006, name: 'Test6', role: 'Develop', sex: 'Women', age: 24, address: 'Shanghai' },
        { id: 10007, name: 'Test7', role: 'Test', sex: 'Man', age: 52, address: 'test abc' },
        { id: 10008, name: 'Test8', role: 'PM', sex: 'Women', age: 34, address: 'Guangzhou' },
        { id: 10009, name: 'Test9', role: 'PM', sex: 'Man', age: 24, address: 'test abc' },
        { id: 100010, name: 'Test10', role: 'Test', sex: 'Women', age: 39, address: 'Shanghai' },
        { id: 100011, name: 'Test12', role: 'PM', sex: 'Women', age: 37, address: 'test abc' },
        { id: 100012, name: 'Test12', role: 'Develop', sex: 'Man', age: 44, address: 'test abc' },
        { id: 100013, name: 'Test13', role: 'Develop', sex: 'Women', age: 33, address: 'Shanghai' },
        { id: 100014, name: 'Test14', role: 'PM', sex: 'Man', age: 46, address: 'Shanghai' },
        { id: 100015, name: 'Test15', role: 'Test', sex: 'Women', age: 39, address: 'Guangzhou' },
        { id: 100016, name: 'Test16', role: 'Develop', sex: 'Man', age: 24, address: 'test abc' },
        { id: 100017, name: 'Test17', role: 'Test', sex: 'Women', age: 42, address: 'test abc' },
        { id: 100018, name: 'Test18', role: 'Develop', sex: 'Man', age: 24, address: 'Shanghai' },
        { id: 100019, name: 'Test19', role: 'PM', sex: 'Women', age: 51, address: 'Guangzhou' },
        { id: 100020, name: 'Test20', role: 'Develop', sex: 'Women', age: 49, address: 'Shanghai' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
