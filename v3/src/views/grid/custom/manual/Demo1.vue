<template>
  <div>
    <p>
      <vxe-checkbox v-for="(column,index) in columns" :key="index" v-model="column.visible">{{ column.title }}</vxe-checkbox>
      <vxe-button @click="refreshColEvent">刷新列信息</vxe-button>
      <vxe-button @click="resetColEvent">重置个性化设置</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeTableDefines, VxeGridInstance, VxeGridProps } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 500,
      loading: false,
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名', visible: false },
        { field: 'role', title: '岗位' },
        {
          title: '基本信息',
          children: [
            { field: 'sex', title: '性别', visible: false },
            { field: 'age', title: '年龄' },
            {
              title: '其他信息',
              children: [
                { field: 'rate', title: 'Rate' },
                { field: 'flag', title: 'Flag' }
              ]
            }
          ]
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
      ]
    }

    return {
      columns: [] as VxeTableDefines.ColumnInfo<RowVO>[],
      gridOptions
    }
  },
  mounted () {
    setTimeout(() => {
      this.$nextTick(() => {
        // 获取所有列配置
        const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
        if ($grid) {
          this.gridOptions.loading = true
          this.columns = $grid.getColumns()
          setTimeout(() => {
            this.gridOptions.loading = false
          }, 800)
        }
      })
    }, 100)
  },
  methods: {
    refreshColEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.refreshColumn()
      }
    },
    resetColEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.resetColumn()
      }
    }
  }
})
</script>
