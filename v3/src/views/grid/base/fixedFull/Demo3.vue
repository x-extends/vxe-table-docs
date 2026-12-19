<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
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
      border: true,
      showFooter: true,
      height: 500,
      columns: [
        {
          title: '基本信息',
          fixed: 'left',
          children: [
            { type: 'seq', width: 70, fixed: 'left' },
            { field: 'name', title: '姓名', width: 300, fixed: 'left' }
          ]
        },
        {
          title: '更多信息',
          children: [
            { field: 'role', title: '岗位', width: 400 },
            { field: 'age', title: '年龄', minWidth: 200 },
            {
              title: '详细信息',
              children: [
                { field: 'sex', title: '性别', minWidth: 600 },
                { field: 'num', title: '数量', minWidth: 500 }
              ]
            }
          ]
        },
        {
          title: '额外信息',
          fixed: 'right',
          children: [
            { field: 'date3', title: '日期', width: 140, fixed: 'right' },
            { field: 'address', title: '操作', fixed: 'right', width: 200, showOverflow: true }
          ]
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '测试工程师', sex: '男', age: 21, address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '开发工程师', sex: '女', age: 20, address: '上海市浦东新区' },
        { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, address: '上海市浦东新区' },
        { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区' }
      ],
      footerData: [
        { sex: '567', age: '123' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
