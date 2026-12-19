<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @form-submit="formSubmitEvent"
      @form-reset="formResetEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: string
  name: string
  role: string
  sex: string
  num: string
  address: string
  startAndEnd: string[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      showOverflow: true,
      border: true,
      height: 500,
      formConfig: {
        data: {
          name: '',
          role: '',
          sex: '',
          num: '',
          address: '',
          startAndEnd: []
        },
        items: [
          { field: 'name', title: '姓名', itemRender: { name: 'VxeInput' } },
          { field: 'num', title: '数量', itemRender: { name: 'VxeNumberInput' } },
          { field: 'startAndEnd', title: '开始日期-结束日期', itemRender: { name: 'VxeDateRangePicker' } },
          {
            itemRender: {
              name: 'VxeButtonGroup',
              options: [
                { type: 'submit', content: '搜索', status: 'primary' },
                { type: 'reset', content: '重置' }
              ]
            }
          }
        ]
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: '10001', name: '张三1', role: '开发工程师', sex: '男', num: '28', address: '上海市浦东新区', startAndEnd: [] },
        { id: '10002', name: '李四2', role: '测试工程师', sex: '女', num: '22', address: '广州市天河区', startAndEnd: [] },
        { id: '10003', name: '王五3', role: '产品经理', sex: '男', num: '32', address: '上海市浦东新区', startAndEnd: [] },
        { id: '10004', name: '赵六4', role: '设计师', sex: '女', num: '24', address: '上海市浦东新区', startAndEnd: [] },
        { id: '10005', name: '张三5', role: '开发工程师', sex: '男', num: '42', address: '广州市天河区', startAndEnd: [] },
        { id: '10006', name: '李四6', role: '测试工程师', sex: '女', num: '39', address: '上海市浦东新区', startAndEnd: [] },
        { id: '10007', name: '王五7', role: '开发工程师', sex: '男', num: '46', address: '上海市浦东新区', startAndEnd: [] },
        { id: '10008', name: '赵六8', role: '产品经理', sex: '女', num: '49', address: '广州市天河区', startAndEnd: [] }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    formSubmitEvent () {
      console.log('form submit')
    },
    formResetEvent () {
      console.log('form reset')
    }
  }
})
</script>
