<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: string
  name: string
  role: string
  sex: string
  num: string
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      loading: false,
      height: 400,
      showFooter: true,
      showOverflow: true,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 400 },
        { field: 'role', title: '岗位', width: 300 },
        { field: 'sex', title: '性别', width: 100 },
        { field: 'num', title: '数量', width: 120 },
        { field: 'address', title: '地址', minWidth: 300 }
      ],
      data: [],
      footerData: [
        { seq: '合计', num: '-' },
        { seq: '平均', num: '-' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    // 模拟后端接口
    loadList  () {
      this.gridOptions.loading = true
      setTimeout(() => {
        this.gridOptions.data = [
          { id: '10001', name: '张三1', role: '开发工程师', sex: '男', num: '28', address: '上海市浦东新区' },
          { id: '10002', name: '李四2', role: '测试工程师', sex: '女', num: '22', address: '广州市天河区' },
          { id: '10003', name: '王五3', role: '产品经理', sex: '男', num: '32', address: '上海市浦东新区' },
          { id: '10004', name: '赵六4', role: '设计师', sex: '女', num: '24', address: '上海市浦东新区' },
          { id: '10005', name: '张三5', role: '开发工程师', sex: '男', num: '42', address: '广州市天河区' },
          { id: '10006', name: '李四6', role: '测试工程师', sex: '女', num: '39', address: '上海市浦东新区' },
          { id: '10007', name: '王五7', role: '开发工程师', sex: '男', num: '46', address: '上海市浦东新区' },
          { id: '10008', name: '赵六8', role: '产品经理', sex: '女', num: '49', address: '广州市天河区' }
        ]
        this.gridOptions.footerData = [
          { seq: '合计', num: '￥282' },
          { seq: '平均', num: '2.88 元' }
        ]
        this.gridOptions.loading = false
      }, 3000)
    }
  },
  created () {
    this.loadList()
  }
})
</script>
