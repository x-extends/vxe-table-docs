<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData"
    >
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名">
        <template #default="{ row }">
          <vxe-input v-if="row.isEdit" v-model="row.name"></vxe-input>
          <span v-else>{{ row.name }}</span>
        </template>
      </vxe-column>
      <vxe-column field="sex" title="性别">
        <template #default="{ row }">
          <vxe-select v-if="row.isEdit" v-model="row.sex" :options="sexList"></vxe-select>
          <span v-else>{{ row.sex }}</span>
        </template>
      </vxe-column>
      <vxe-column field="age" title="年龄">
        <template #default="{ row }">
          <vxe-input v-if="row.isEdit" v-model="row.age"></vxe-input>
          <span v-else>{{ row.age }}</span>
        </template>
      </vxe-column>
      <vxe-column field="action" title="操作">
        <template #default="{ row }">
          <vxe-button v-if="row.isEdit" mode="text" status="success" :loading="row.isLoading" @click="handleSave(row)">保存</vxe-button>
          <vxe-button v-else mode="text" status="primary" @click="handleEdit(row)">编辑</vxe-button>
          <vxe-button v-if="row.isEdit" mode="text" @click="cancelEdit(row)">取消</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  isEdit: boolean
  isLoading: boolean
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', isEdit: false, isLoading: false },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', isEdit: false, isLoading: false },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区', isEdit: false, isLoading: false },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区', isEdit: false, isLoading: false }
    ]

    const sexList = [
      { label: '男', value: '男' },
      { label: '女', value: '女' }
    ]

    return {
      tableData,
      sexList
    }
  },
  methods: {
    handleEdit (row: RowVO) {
      row.isEdit = true
    },
    cancelEdit (row: RowVO) {
      row.isEdit = false
    },
    handleSave (row: RowVO) {
      row.isLoading = true
      // 模拟后端接口
      setTimeout(() => {
        row.isEdit = false
        row.isLoading = false
      }, 300)
    }
  }
})
</script>
