<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #expand_content="{ row }">
        <vxe-grid v-bind="subGridOptions" :data="row.subList"></vxe-grid>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  subList: any[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      showHeaderOverflow: true,
      showFooterOverflow: true,
      height: 800,
      expandConfig: {
        padding: true
      },
      virtualYConfig: {
        enabled: true,
        gt: 0
      },
      columns: [
        { type: 'seq', fixed: 'left', width: 70 },
        { type: 'expand', width: 60, fixed: 'left', slots: { content: 'expand_content' } },
        { field: 'name', title: '姓名', minWidth: 400 },
        { field: 'role', title: '岗位', minWidth: 300 },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'attr1', title: 'Attr1', width: 260 },
        { field: 'attr2', title: 'Attr2', width: 400 },
        { field: 'attr3', title: 'Attr3', width: 360 },
        { field: 'sex', title: '性别', width: 100, fixed: 'right' }
      ],
      data: []
    }

    const subGridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      columns: [
        { field: 'birthday', title: '生日' },
        { field: 'city', title: '城市' },
        { field: 'address', title: '地址' }
      ]
    }

    return {
      gridOptions,
      subGridOptions
    }
  },
  methods: {
    // 模拟行数据
    loadList (size = 200) {
      const dataList: RowVO[] = []
      for (let i = 0; i < size; i++) {
        const subList: any[] = []
        for (let i = 0; i < XEUtils.random(0, 6); i++) {
          subList.push({
            birthday: '2025-01-01',
            city: '深圳市',
            address: '深圳市南山区'
          })
        }
        dataList.push({
          id: 10000 + i,
          name: ['张三', '李四', '王五', '赵六'][i % 4] + (i + 1),
          role: '开发工程师',
          sex: '男',
          age: 18,
          subList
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
