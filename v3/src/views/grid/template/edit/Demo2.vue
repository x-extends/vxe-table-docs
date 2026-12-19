<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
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
    const gridOptions: VxeGridProps<RowVO> = {}

    const sexOptions = [
      { label: '男', value: '1' },
      { label: '女', value: '0' }
    ]

    return {
      gridOptions,
      sexOptions
    }
  },
  created () {
    this.gridOptions = {
      border: true,
      showOverflow: true,
      editConfig: {
        mode: 'cell',
        trigger: 'click'
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名' },
        {
          field: 'sex',
          title: '性别',
          editRender: {},
          slots:
        {
          edit: ({ row }) => {
            return <vxe-select v-model={row.sex} options={this.sexOptions}></vxe-select>
          },
          default: ({ row }) => {
            return <span>{ this.formatSex(row) }</span>
          }
        }
        },
        {
          field: 'num',
          title: '数量',
          editRender: {},
          slots: {
            edit: ({ row }) => {
              return <vxe-input v-model={row.num}></vxe-input>
            }
          }
        },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' }
      ]
    }
  },
  methods: {
    formatSex  (row: RowVO) {
      return row.sex === '1' ? '男' : '女'
    }
  }
})
</script>
