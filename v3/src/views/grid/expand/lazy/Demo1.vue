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
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28 },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22 },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32 },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24 }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
