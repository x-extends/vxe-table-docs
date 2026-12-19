<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #group_name="{ row }">
        <span v-if="row.type === 'group'">
          <vxe-tag :status="row.level === 1 ? 'success' : 'warning'" class="group-name">{{ row.name }}</vxe-tag>
          <span class="group-count">数量：{{ row.count }}</span>
        </span>
        <span v-else>{{ row.seq }}</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  seq: string
  name: string
  role: string
  sex: string
  age: number
  address: string
  count?: number
  type?: string
  level?: number
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      mergeCells: [
        { row: 0, col: 0, rowspan: 1, colspan: 5 },
        { row: 2, col: 0, rowspan: 1, colspan: 5 }
      ],
      columns: [
        { field: 'seq', title: '序号', width: 70, slots: { default: 'group_name' } },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址', showOverflow: true }
      ],
      data: [
        { id: 10000001, name: '销售冠军', role: '', sex: '', age: 0, address: '', count: 1, type: 'group', level: 1, seq: '' },
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', seq: '1' },
        { id: 10000002, name: '普通销售', role: '', sex: '', age: 0, address: '', count: 3, type: 'group', level: 2, seq: '' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', seq: '2' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', seq: '3' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', seq: '4' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>

<style lang="scss" scoped>
.group-name {
  padding: 0 8px;
}
.group-count {
  padding-left: 8px;
}
</style>
