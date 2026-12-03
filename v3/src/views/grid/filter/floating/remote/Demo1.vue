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
        { field: 'name', title: 'Name', filterRender: { name: 'VxeInput', props: { clearable: true } } },
        {
          field: 'sex',
          title: 'Sex',
          filterRender: {
            name: 'VxeSelect',
            props: {
              clearable: true
            },
            options: [
              { label: 'Man', value: '1' },
              { label: 'Woman', value: '0' }
            ]
          },
          cellRender: {
            name: 'FormatSelect',
            options: [
              { label: 'Man', value: '1' },
              { label: 'Woman', value: '0' }
            ]
          }
        },
        { field: 'age', title: 'Age', filterRender: { name: 'VxeNumberInput', props: { clearable: true } } },
        { field: 'date', title: 'Date', filterRender: { name: 'VxeDatePicker', props: { clearable: true } } }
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
        { id: 10001, name: 'Test1', role: 'Develop', sex: '1', age: 28, num: '3.8', num2: '3.8', date: '2026-10-01', address: 'test abc' },
        { id: 10002, name: 'Test2', role: 'Test', sex: '0', age: 22, num: '511', num2: '511', date: '2026-10-01', address: 'Guangzhou' },
        { id: 10003, name: 'Test3', role: 'PM', sex: '1', age: 32, num: '12.8', num2: '12.8', date: '2026-10-10', address: 'Shanghai' },
        { id: 10004, name: 'Test4', role: 'Designer', sex: '0', age: 23, num: '103', num2: '103', date: '2026-10-10', address: 'test abc' },
        { id: 10005, name: 'Test5', role: 'Develop', sex: '0', age: 30, num: '56', num2: '56', date: '2026-10-01', address: 'Shanghai' },
        { id: 10006, name: 'Test6', role: 'Designer', sex: '0', age: 21, num: '49', num2: '49', date: '2026-10-01', address: 'test abc' },
        { id: 10007, name: 'Test7', role: 'Test', sex: '1', age: 29, num: '400.9', num2: '400.9', date: '2026-10-01', address: 'test abc' },
        { id: 10008, name: 'Test8', role: 'Develop', sex: '1', age: 48, num: '5000', num2: '5000', date: '2026-10-18', address: 'test abc' },
        { id: 10009, name: 'Test9', role: 'Develop', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-10', address: 'test abc' },
        { id: 10010, name: 'Test10', role: 'Develop', sex: '0', age: 29, num: '5000', num2: '5000', date: '2026-12-18', address: 'test abc' },
        { id: 10011, name: 'Test11', role: 'Develop', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10012, name: 'Test12', role: 'Test', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10013, name: 'Test13', role: 'Develop', sex: '1', age: 23, num: '5000', num2: '5000', date: '2026-12-01', address: 'test abc' },
        { id: 10014, name: 'Test14', role: 'Develop', sex: '0', age: 21, num: '5000', num2: '5000', date: '2026-12-18', address: 'test abc' },
        { id: 10015, name: 'Test15', role: 'Develop', sex: '0', age: 35, num: '5000', num2: '5000', date: '2026-12-01', address: 'test abc' },
        { id: 10016, name: 'Test16', role: 'Test', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-20', address: 'test abc' },
        { id: 10017, name: 'Test17', role: 'Develop', sex: '1', age: 28, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10018, name: 'Test18', role: 'PM', sex: '0', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10019, name: 'Test19', role: 'Designer', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10020, name: 'Test20', role: 'Develop', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-12-01', address: 'test abc' },
        { id: 10021, name: 'Test21', role: 'Designer', sex: '1', age: 51, num: '5000', num2: '5000', date: '2026-10-20', address: 'test abc' },
        { id: 10022, name: 'Test22', role: 'PM', sex: '0', age: 64, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10023, name: 'Test23', role: 'PM', sex: '1', age: 67, num: '5000', num2: '5000', date: '2026-09-01', address: 'test abc' },
        { id: 10024, name: 'Test24', role: 'Develop', sex: '0', age: 45, num: '5000', num2: '5000', date: '2026-09-01', address: 'test abc' },
        { id: 10023, name: 'Test25', role: 'PM', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10025, name: 'Test23', role: 'Develop', sex: '1', age: 59, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' },
        { id: 10026, name: 'Test26', role: 'Designer', sex: '0', age: 53, num: '5000', num2: '5000', date: '2026-06-24', address: 'test abc' },
        { id: 10027, name: 'Test27', role: 'Develop', sex: '1', age: 35, num: '5000', num2: '5000', date: '2026-06-01', address: 'test abc' },
        { id: 10028, name: 'Test28', role: 'Designer', sex: '1', age: 30, num: '5000', num2: '5000', date: '2026-06-24', address: 'test abc' },
        { id: 10029, name: 'Test29', role: 'Test', sex: '1', age: 25, num: '5000', num2: '5000', date: '2026-10-01', address: 'test abc' }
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
