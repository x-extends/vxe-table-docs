<template>
  <div>
    <vxe-table
      :expand-config="expandConfig"
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column type="expand" width="60">
        <template #content="{ row }">
          <div>Name：{{ row.name }}</div>
          <div>Mobile：{{ row.subInfo ? row.subInfo.mobile : '' }}</div>
          <div>Address：{{ row.subInfo ? row.subInfo.address : '' }}</div>
        </template>
      </vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTablePropTypes } from 'vxe-table'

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
function findSubInfo (id: number) {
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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28 },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22 },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32 },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24 }
    ]

    const expandConfig: VxeTablePropTypes.ExpandConfig<RowVO> = {
      lazy: true,
      loadMethod: ({ row }) => {
        // 调用接口
        return findSubInfo(row.id).then(data => {
          row.subInfo = data
        })
      }
    }

    return {
      tableData,
      expandConfig
    }
  }
})
</script>
