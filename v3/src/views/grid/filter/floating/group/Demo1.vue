<template>
  <div>
    显示图标按钮：<vxe-switch v-model="filterConfig.showIcon"></vxe-switch>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps, VxeTablePropTypes, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  date: string
}

export default Vue.extend({
  data () {
    const filterConfig: VxeTablePropTypes.FilterConfig<RowVO> = {
      showIcon: true
    }

    const sexFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeSelect',
      props: {
        clearable: true
      },
      options: [
        { label: '男', value: '男' },
        { label: '女', value: '女' }
      ]
    }

    const roleFilterRender: VxeColumnPropTypes.FilterRender = {
      name: 'VxeInput'
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 600,
      filterConfig,
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'name', title: '姓名', filterRender: { name: 'VxeInput', props: { clearable: true } } },
        {
          title: '分组1',
          children: [
            { field: 'sex', title: '性别', filterRender: sexFilterRender }
          ]
        },
        {
          title: '分组3',
          children: [
            { field: 'role', title: '岗位', filterRender: roleFilterRender },
            {
              title: '分组2',
              children: [
                { field: 'age', title: '年龄', filterRender: { name: 'VxeNumberInput', props: { clearable: true } } },
                { field: 'date', title: '日期', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } }
              ]
            }
          ]
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, date: '2025-10-01' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '男', age: 22, date: '2025-10-02' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '女', age: 32, date: '2025-10-05' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '男', age: 54, date: '2025-10-14' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 44, date: '2025-09-01' },
        { id: 10006, name: '李四6', role: '开发工程师', sex: '女', age: 24, date: '2025-08-15' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 52, date: '2025-11-12' },
        { id: 10008, name: '赵六8', role: '产品经理', sex: '女', age: 34, date: '2025-11-27' },
        { id: 10009, name: '张三9', role: '产品经理', sex: '男', age: 24, date: '2025-10-18' },
        { id: 100010, name: '李四10', role: '开发工程师', sex: '女', age: 24, date: '2025-10-25' }
      ]
    }

    return {
      gridOptions,
      filterConfig,
      sexFilterRender,
      roleFilterRender
    }
  }
})
</script>
