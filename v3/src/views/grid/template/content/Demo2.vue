<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string,
  list: {
    nickname: string
    content: string
    amount: number
  }[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      expandConfig: {
        padding: true
      },
      columns: [
        { type: 'seq', width: 70 },
        {
          type: 'expand',
          width: 80,
          slots: {
            content: ({ row }) => {
              return <vxe-table border data={row.list}>
                <vxe-column field="nickname" title="昵称"></vxe-column>
                <vxe-column field="content" title="内容"></vxe-column>
                <vxe-column field="amount" title="金额"></vxe-column>
              </vxe-table>
            }
          }
        },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'num', title: '数量' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        {
          id: 10001,
          name: '张三1',
          role: '开发工程师',
          sex: '0',
          age: 28,
          num: 234,
          address: '上海市浦东新区',
          list: [
            { nickname: '张三', content: '内容22', amount: 99 },
            { nickname: '王五', content: '内容56', amount: 42 },
            { nickname: '老六', content: '内容785', amount: 23 }
          ]
        },
        {
          id: 10002,
          name: '李四2',
          role: '测试工程师',
          sex: '1',
          age: 22,
          num: 34,
          address: '广州市天河区',
          list: [
            { nickname: '张三', content: '内容184', amount: 45 },
            { nickname: '李四', content: '内容2344', amount: 64 }
          ]
        }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
