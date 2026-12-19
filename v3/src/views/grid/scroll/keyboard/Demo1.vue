<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps } from 'vxe-table'

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps = {
      border: true,
      showOverflow: true,
      showHeaderOverflow: true,
      showFooterOverflow: true,
      keepSource: true,
      height: 500,
      columnConfig: { resizable: true },
      loading: false,
      mouseConfig: { selected: true },
      editConfig: { trigger: 'dblclick', mode: 'cell', showStatus: true },
      keyboardConfig: { isArrow: true, isDel: true, isEnter: true, isTab: true, isEdit: true },
      virtualYConfig: { enabled: true },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 100 },
        { field: 'name', title: '姓名', sortable: true, width: 200, editRender: { name: 'input' } },
        { field: 'age', title: '年龄', width: 200, editRender: { name: 'input' } },
        { field: 'sex', title: '性别', width: 200, editRender: { name: 'input' } },
        { field: 'rate', title: 'Rate', width: 200, editRender: { name: 'input' } },
        { field: 'region', title: 'Region', width: 200, editRender: { name: 'input' } },
        { field: 'time', title: 'Time', width: 200, editRender: { name: 'input' } },
        { field: 'address', title: '地址', width: 300, showOverflow: true },
        { field: 'updateTime', title: 'UpdateTime', width: 200 },
        { field: 'createTime', title: 'CreateTime', width: 200 }
      ]
    }

    return {
      gridOptions
    }
  },
  mounted () {
    this.findList()
  },
  methods: {
    mockList (size: number) {
      const list: any[] = []
      for (let index = 0; index < size; index++) {
        list.push({
          checked: false,
          name: `名称${index}`,
          sex: '0',
          num: 123,
          age: 18,
          num2: 234,
          rate: 3,
          address: '深圳市南山区'
        })
      }
      return list
    },
    findList () {
      this.gridOptions.loading = true
      return new Promise(resolve => {
        setTimeout(() => {
          const tableData = this.mockList(600)
          // 阻断 vue 对大数组的监听，避免 vue 绑定大数据造成短暂的卡顿
          const $grid = this.$refs.gridRef as VxeGridInstance
          if ($grid) {
            $grid.reloadData(tableData)
          }
          resolve(null)
          this.gridOptions.loading = false
        }, 300)
      })
    }
  }
})
</script>
