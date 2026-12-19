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
  nickname: string
  role: string
  sex: string
  age: number
  date: string
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      showHeaderOverflow: true,
      showFooterOverflow: true,
      height: 800,
      virtualYConfig: {
        enabled: true,
        gt: 0
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', width: 'auto' },
        { field: 'nickname', title: '昵称', width: 'auto' },
        { field: 'role', title: '岗位', width: 'auto' },
        { field: 'sex', title: '性别', width: 80 },
        { field: 'age', title: '年龄', width: 80 },
        { field: 'date', title: '日期', minWidth: 120 },
        { field: 'address', title: '地址', minWidth: 120 }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  created () {
    this.loadList(500)
  },
  methods: {
    // 模拟行数据
    loadList (size = 200) {
      const dataList: RowVO[] = []
      for (let i = 0; i < size; i++) {
        dataList.push({
          id: 10000 + i,
          name: i === 30 ? `张三张三张三${i}` : i === 50 ? `TTTTTTTTTTTTTTTTTTTTT${i}` : `${['张三', '李四', '王五', '赵六'][i % 4]}${i + 1}`,
          nickname: i === 100 ? `NameNameNameNameName${i}` : i === 120 ? `UUUUUUUUUUUUUUUUUUUUUUUUUUUU${i}` : `Name${i}`,
          role: i === 130 ? `开发工程师开发工程师开发工程师${i}` : i === 150 ? `DDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDDD${i}` : `开发工程师${i}`,
          sex: '男',
          age: 18,
          date: '2018-01-01',
          address: '上海市浦东新区'
        })
      }
      this.gridOptions.data = dataList
    }
  }
})
</script>
