<template>
  <div>
    <vxe-grid v-bind="gridOptions" :footer-data="footerData"></vxe-grid>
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

const sumNum = (list: RowVO[] | undefined, field: string) => {
  let count = 0
  if (list) {
    list.forEach(item => {
      count += Number(item[field])
    })
  }
  return count
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        {
          field: 'num',
          title: '数量',
          slots: {
            footer: ({ row }) => {
              return <span style="color: red">￥{ row.num }元</span>
            }
          }
        },
        {
          field: 'age',
          title: '年龄',
          slots: {
            footer () {
              return <span style="color: blue">{sumNum(gridOptions.data, 'age')}元</span>
            }
          }
        },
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
  },
  computed: {
    footerData () {
      return [
        { seq: '合计', num: sumNum(this.gridOptions.data, 'num') }
      ]
    }
  }
})
</script>
