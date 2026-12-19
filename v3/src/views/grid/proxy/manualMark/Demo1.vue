<template>
  <div>
    <vxe-button @click="setPendingEvent">设置第2行尾标记状态</vxe-button>
    <vxe-button status="primary" @click="saveEvent">保存</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

// 模拟接口
const findList = () => {
  return new Promise<RowVO[]>(resolve => {
    setTimeout(() => {
      const list = [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, address: '深圳市南山区' },
        { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, address: '深圳市南山区' },
        { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', nickname: 'T9', role: '开发工程师', sex: '男', age: 35, address: '深圳市南山区' },
        { id: 100010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '男', age: 35, address: '广州市天河区' }
      ]
      resolve(list)
    }, 100)
  })
}

// 模拟接口
const saveApi = (pendingRecords: RowVO[]) => {
  return new Promise<void>(resolve => {
    setTimeout(() => {
      console.log(`已删除 ${pendingRecords.length} 行`, pendingRecords)
      resolve()
    }, 150)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      proxyConfig: {
        ajax: {
          query: () => {
            return findList()
          },
          save: ({ body }) => {
            // 接收 Promise<any>
            return saveApi(body.pendingRecords)
          }
        }
      },
      columns: [
        { type: 'checkbox', width: 50 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址', showOverflow: true }
      ]
    }
    return {
      gridOptions
    }
  },
  methods: {
    setPendingEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const data = $grid.getData()
        $grid.setPendingRow(data[1], true)
      }
    },
    saveEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.commitProxy('save')
      }
    }
  }
})
</script>
