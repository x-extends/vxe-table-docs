<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #expand_content="{ row }">
        <div>Name：{{ row.name }}</div>
        <div>Mobile：{{ row.subInfo ? row.subInfo.mobile : '' }}</div>
        <div>Address：{{ row.subInfo ? row.subInfo.address : '' }}</div>
      </template>
    </vxe-grid>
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
  subInfo?: {
    mobile: string
    address: string
  }
}

// 模拟接口
const findSubInfo = (id: number) => {
  return new Promise<{
    mobile: string
    address: string
  }>(resolve => {
    setTimeout(() => {
      resolve({
        mobile: `${id}111111`,
        address: `${id}xxxxxxx`
      })
    }, 300)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      rowConfig: {
        keyField: 'id'
      },
      expandConfig: {
        lazy: true,
        loadMethod ({ row }) {
          // 调用接口
          return findSubInfo(row.id).then(data => {
            row.subInfo = data
          })
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { type: 'expand', width: 60, slots: { content: 'expand_content' } },
        { field: 'name', title: 'Name' },
        { field: 'sex', title: 'Sex' },
        { field: 'age', title: 'Age' }
      ],
      data: [
        { id: 10001, name: 'Test1', role: 'Develop', sex: 'Man', age: 28 },
        { id: 10002, name: 'Test2', role: 'Test', sex: 'Women', age: 22 },
        { id: 10003, name: 'Test3', role: 'PM', sex: 'Man', age: 32 },
        { id: 10004, name: 'Test4', role: 'Designer', sex: 'Women', age: 24 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
