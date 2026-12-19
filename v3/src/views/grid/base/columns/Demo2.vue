<template>
  <div>
    <vxe-button status="primary" @click="addColumn()">增加列</vxe-button>

    <vxe-grid v-bind="gridOptions">
      <template #attrHeader="{ column }">
        <span>{{ column.title }}</span>
        <vxe-button mode="text" status="error" @click="removeColumn(column.field)">删除</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  attr1: string
  attr2: string
  attr3: string
  attr4: string
  attr5: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'columns'> = {
      border: true,
      loading: false,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '' }
      ]
    }

    const keyFlag = 1

    return {
      gridOptions,
      keyFlag
    }
  },
  methods: {
    addColumn () {
      this.gridOptions.columns.push({
        field: `attr_${this.keyFlag}`,
        title: `列_${this.keyFlag}`,
        width: 140,
        slots: {
          header: 'attrHeader'
        }
      })
      this.keyFlag++
    },
    removeColumn (field: string) {
      this.gridOptions.columns = this.gridOptions.columns.filter(item => item.field !== field)
    }
  }
})
</script>
