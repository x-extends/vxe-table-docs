<template>
  <div>
    <vxe-button status="success" @click="getUpdateEvent">获取已修改数据</vxe-button>
    <vxe-grid v-bind="gridOptions" @edit-closed="editClosedEvent">
      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="updateRow1(row)">修改1</vxe-button>
        <vxe-button mode="text" status="primary" @click="updateRow2(row)">修改2</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridProps, VxeWithRequired } from 'vxe-table'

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
    const updateRecords: RowVO[] = []

    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      showOverflow: true,
      height: 400,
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
        { field: 'sex', title: '性别', editRender: { name: 'input' } },
        { field: 'age', title: '年龄', editRender: { name: 'input' } },
        { field: 'action', title: '操作', width: 140, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      updateRecords,
      gridOptions
    }
  },
  methods: {
    updateRow1 (row: RowVO) {
      row.name = `Name_${new Date().getTime()}`
      if (!this.updateRecords.some(item => item.id === row.id)) {
        this.updateRecords.push(row)
      }
    },
    updateRow2 (row: RowVO) {
      row.age++
      if (!this.updateRecords.some(item => item.id === row.id)) {
        this.updateRecords.push(row)
      }
    },
    editClosedEvent ({ row }) {
      if (!this.updateRecords.some(item => item.id === row.id)) {
        this.updateRecords.push(row)
      }
    },
    getUpdateEvent () {
      VxeUI.modal.alert(`修改：${this.updateRecords.length} 行`)
    }
  }
})
</script>
