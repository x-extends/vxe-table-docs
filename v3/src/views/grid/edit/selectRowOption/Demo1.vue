<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #roleEdit="{ row }">
        <vxe-select v-model="row.role" :options="row.roleOptions"></vxe-select>
      </template>
      <template #roleDefault="{ row }">
        <span>{{ formatSexLabel(row.role, row.roleOptions) }}</span>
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
  address: string
  roleOptions: any[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'input' } },
        { field: 'role', title: '岗位', editRender: {}, slots: { edit: 'roleEdit', default: 'roleDefault' } },
        { field: 'age', title: '年龄', editRender: { name: 'input' } }
      ],
      data: [
        {
          id: 10001,
          name: '张三1',
          role: '11',
          sex: '男',
          age: 28,
          address: '上海市浦东新区',
          roleOptions: [
            { label: '前端人员', value: '11' },
            { label: '后端人员', value: '12' }
          ]
        },
        {
          id: 10002,
          name: '李四2',
          role: '21',
          sex: '女',
          age: 22,
          address: '广州市天河区',
          roleOptions: [
            { label: '产品经理', value: '21' },
            { label: '部门经理', value: '22' }
          ]
        },
        {
          id: 10003,
          name: '王五3',
          role: '33',
          sex: '男',
          age: 32,
          address: '上海市浦东新区',
          roleOptions: [
            { label: '设计师', value: '31' },
            { label: '美工', value: '33' }
          ]
        },
        {
          id: 10004,
          name: '赵六4',
          role: '41',
          sex: '女',
          age: 24,
          address: '上海市浦东新区',
          roleOptions: [
            { label: '测试人员', value: '41' },
            { label: '测试组长', value: '42' }
          ]
        }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    formatSexLabel (role: string, roleOptions: any) {
      const item = roleOptions.find(item => item.value === role)
      return item ? item.label : role
    }
  }
})
</script>
