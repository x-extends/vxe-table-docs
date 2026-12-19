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
      showOverflow: true,
      showHeaderOverflow: true,
      showFooterOverflow: true,
      height: 600,
      columnConfig: {
        resizable: true
      },
      virtualYConfig: {
        enabled: true,
        gt: 0
      },
      columns: [
        { type: 'seq', width: 70 },
        {
          title: '分组1',
          children: [
            { field: 'name', title: '姓名' },
            { field: 'role', title: '岗位' }
          ]
        },
        {
          title: '分组1',
          children: [
            { field: 'sex', title: '性别' },
            { field: 'attr1', title: 'Attr1' },
            { field: 'attr2', title: 'Attr2' }
          ]
        },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: []
    }

    return {
      gridOptions
    }
  },
  methods: {
    // 模拟行数据
    loadList (size = 200) {
      const dataList: RowVO[] = []
      for (let i = 0; i < size; i++) {
        dataList.push({
          id: 10000 + i,
          name: ['张三', '李四', '王五', '赵六'][i % 4] + (i + 1),
          role: '开发工程师',
          sex: '男',
          age: 40,
          address: '上海市浦东新区'
        })
      }
      this.gridOptions.data = dataList
    }
  },
  created () {
    this.loadList(500)
  }
})
</script>
