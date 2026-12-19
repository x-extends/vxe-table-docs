<template>
  <div>
    <vxe-grid class="reverse-table" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps, VxeGridPropTypes } from 'vxe-table'

interface RowVO {
  [key: string]: any
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      height: 400,
      showHeader: false,
      columns: [],
      data: []
    }

    const myColumns = [
      { field: 'id', title: 'ID' },
      { field: 'name', title: '姓名' },
      { field: 'role', title: '岗位' },
      { field: 'sex', title: '性别' },
      { field: 'age', title: '年龄' },
      { field: 'address', title: '地址' },
      { field: 'rate', title: '费率' },
      { field: 'date3', title: '日期' },
      { field: 'updateTime', title: '更新时间' },
      { field: 'createTime', title: '创建时间' }
    ]

    const myData = [
      { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, rate: 2, address: '深圳市南山区', date3: '20:30', updateTime: '2020-09-16', createTime: '2020-09-16' },
      { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, rate: 2, address: '北京市朝阳区', date3: '20:30', updateTime: '2019-09-16', createTime: '2020-09-16' },
      { id: 10003, name: '王五3', nickname: 'T3', role: '产品经理', sex: '男', age: 32, rate: 6, address: '上海市浦东新区', date3: '20:30', updateTime: '2020-09-16', createTime: '2021-09-16' },
      { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, rate: 2, address: '深圳市南山区', date3: '20:30', updateTime: '2020-09-16', createTime: '2020-09-16' },
      { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, rate: 10, address: '上海市浦东新区 北京市朝阳区 深圳市南山区 深圳市南山区 广州市天河区', date3: '20:30', updateTime: '2020-01-16', createTime: '2020-10-16' },
      { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '女', age: 21, rate: 2, address: '深圳市南山区', date3: '20:30', updateTime: '2018-09-16', createTime: '2020-09-16' },
      { id: 10007, name: '王五7', nickname: 'T7', role: '测试工程师', sex: '男', age: 29, rate: 3, address: '深圳市南山区', date3: '20:30', updateTime: '2020-01-16', createTime: '2020-10-16' },
      { id: 10008, name: '赵六8', nickname: 'T8', role: '开发工程师', sex: '男', age: 35, rate: 2, address: '北京市朝阳区 北京市朝阳区 北京市朝阳区', date3: '20:30', updateTime: '2017-09-16', createTime: '2020-09-16' },
      { id: 10009, name: '张三9', nickname: 'T9', role: '测试工程师', sex: '男', age: 29, rate: 3, address: '深圳市南山区', date3: '20:30', updateTime: '2020-01-16', createTime: '2020-10-16' },
      { id: 10010, name: '李四10', nickname: 'T10', role: '开发工程师', sex: '男', age: 50, rate: 5, address: '深圳市南山区', date3: '20:30', updateTime: '2017-09-16', createTime: '2020-09-16' }
    ]

    return {
      gridOptions,
      myColumns,
      myData
    }
  },
  methods: {
    reverseTable  () {
      const buildData = this.myColumns.map(column => {
        const item: any = { col0: column.title }
        this.myData.forEach((row, index) => {
          item[`col${index + 1}`] = row[column.field]
        })
        return item
      })
      const buildColumns: VxeGridPropTypes.Columns = [
        { field: 'col0', fixed: 'left', width: 100 }
      ]
      this.myData.forEach((item, index) => {
        buildColumns.push({
          field: `col${index + 1}`,
          minWidth: 200
        })
      })
      this.gridOptions.data = buildData
      this.gridOptions.columns = buildColumns
    }

  },
  created () {
    this.reverseTable()
  }
})
</script>

<style lang="scss">
.reverse-table .vxe-body--row .vxe-body--column:first-child {
  background-color: #f8f8f9;
}
</style>
