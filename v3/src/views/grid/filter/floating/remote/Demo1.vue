<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @filter-change="handleFilterChange"
      @clear-all-filter="handleClearAllFilter">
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
  num: string
  num2: string
  date: string
  address: string
}

interface QueryFilterConf {
  field: string
  vals: string[]
}

export default Vue.extend({
  data () {
    const queryFilterConfs: QueryFilterConf[] = []

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      loading: false,
      height: 400,
      columnConfig: {
        resizable: true
      },
      filterConfig: {
        remote: true
      },
      floatingFilterConfig: {
        enabled: true
      },
      columns: [
        { field: 'name', title: '姓名', filterRender: { name: 'VxeInput', props: { clearable: true } } },
        {
          field: 'sex',
          title: '性别',
          filterRender: {
            name: 'VxeSelect',
            props: {
              clearable: true
            },
            options: [
              { label: '男', value: '1' },
              { label: '女', value: '0' }
            ]
          },
          cellRender: {
            name: 'FormatSelect',
            options: [
              { label: '男', value: '1' },
              { label: '女', value: '0' }
            ]
          }
        },
        { field: 'age', title: '年龄', filterRender: { name: 'VxeNumberInput', props: { clearable: true } } },
        { field: 'date', title: '日期', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } }
      ],
      data: []
    }

    return {
      queryFilterConfs,
      gridOptions
    }
  },
  mounted () {
    this.loadList()
  },
  methods: {
    // 模拟后端接口
    loadList () {
      const mockList: RowVO[] = [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '1', age: 28, num: '3.8', num2: '3.8', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '0', age: 22, num: '511', num2: '511', date: '2026-10-01', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '1', age: 32, num: '12.8', num2: '12.8', date: '2026-10-10', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '0', age: 23, num: '103', num2: '103', date: '2026-10-10', address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '0', age: 30, num: '56', num2: '56', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '0', age: 21, num: '49', num2: '49', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '1', age: 29, num: '400.9', num2: '400.9', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '1', age: 48, num: '5000', num2: '5000', date: '2026-10-18', address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '开发工程师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-10', address: '上海市浦东新区' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '0', age: 29, num: '5000', num2: '5000', date: '2026-12-18', address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '开发工程师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '测试工程师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '开发工程师', sex: '1', age: 23, num: '5000', num2: '5000', date: '2026-12-01', address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '0', age: 21, num: '5000', num2: '5000', date: '2026-12-18', address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '开发工程师', sex: '0', age: 35, num: '5000', num2: '5000', date: '2026-12-01', address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '测试工程师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-20', address: '上海市浦东新区' },
        { id: 10017, name: '张三17', role: '开发工程师', sex: '1', age: 28, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '产品经理', sex: '0', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10019, name: '王五19', role: '设计师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-12-01', address: '上海市浦东新区' },
        { id: 10021, name: '张三21', role: '设计师', sex: '1', age: 51, num: '5000', num2: '5000', date: '2026-10-20', address: '上海市浦东新区' },
        { id: 10022, name: '李四22', role: '产品经理', sex: '0', age: 64, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10023, name: '王五23', role: '产品经理', sex: '1', age: 67, num: '5000', num2: '5000', date: '2026-09-01', address: '上海市浦东新区' },
        { id: 10024, name: '赵六24', role: '开发工程师', sex: '0', age: 45, num: '5000', num2: '5000', date: '2026-09-01', address: '上海市浦东新区' },
        { id: 10023, name: '张三25', role: '产品经理', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10025, name: '王五23', role: '开发工程师', sex: '1', age: 59, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' },
        { id: 10026, name: '李四26', role: '设计师', sex: '0', age: 53, num: '5000', num2: '5000', date: '2026-06-24', address: '上海市浦东新区' },
        { id: 10027, name: '王五27', role: '开发工程师', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-06-01', address: '上海市浦东新区' },
        { id: 10028, name: '赵六28', role: '设计师', sex: '1', age: 30, num: '5000', num2: '5000', date: '2026-06-24', address: '上海市浦东新区' },
        { id: 10029, name: '张三29', role: '测试工程师', sex: '1', age: 25, num: '5000', num2: '5000', date: '2026-10-01', address: '上海市浦东新区' }
      ]

      this.gridOptions.loading = true
      const searchConfs = this.queryFilterConfs
      setTimeout(() => {
        this.gridOptions.loading = false
        const result = searchConfs.length
          ? mockList.filter(item => {
            return searchConfs.every(fItem => {
              const cellValue = item[fItem.field as keyof RowVO]
              return fItem.vals.some(val => `${cellValue}`.indexOf(val) > -1)
            })
          })
          : mockList
        this.gridOptions.data = result
        this.gridOptions.loading = false
      }, 300)
    },
    handleFilterChange ({ filterList }: { filterList: any[] }) {
      const searchConfs: QueryFilterConf[] = filterList.map(item => {
        return {
          field: item.field,
          vals: item.datas
        }
      })
      this.queryFilterConfs = searchConfs
      this.loadList()
    },
    handleClearAllFilter () {
      this.queryFilterConfs = []
      this.loadList()
    }
  }
})
</script>
