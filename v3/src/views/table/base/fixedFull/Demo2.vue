<template>
  <div>
    <p>
      <vxe-button @click="toggleFixedColumn('col0', 'left')">切换第一列固定</vxe-button>
      <vxe-button @click="toggleFixedColumn('col1', 'left')">切换第二列固定</vxe-button>
      <vxe-button @click="toggleFixedColumn('col4', 'right')">切换第五列固定</vxe-button>
      <vxe-button @click="toggleFixedColumn('col5', 'right')">切换第六列固定</vxe-button>
    </p>

    <vxe-table
      border
      height="300"
      show-overflow
      :row-config="{isHover: true}"
      :data="tableData">
      <vxe-column type="seq" width="70" :fixed="colFixeds.col0"></vxe-column>
      <vxe-column field="name" title="姓名" width="300" :fixed="colFixeds.col1"></vxe-column>
      <vxe-column field="role" title="岗位" minWidth="300"></vxe-column>
      <vxe-column field="sex" title="性别" minWidth="500"></vxe-column>
      <vxe-column field="date" title="日期" minWidth="600" :fixed="colFixeds.col4"></vxe-column>
      <vxe-column title="操作" width="200" :fixed="colFixeds.col5">
        <template #default>
          <vxe-button status="primary">按钮1</vxe-button>
          <vxe-button>按钮2</vxe-button>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeColumnPropTypes } from 'vxe-table'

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
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
      { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
      { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' },
      { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区' },
      { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区' },
      { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区' },
      { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区' },
      { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
      { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, address: '上海市浦东新区' },
      { id: 10015, name: '王五15', role: '测试工程师', sex: '男', age: 21, address: '上海市浦东新区' },
      { id: 10016, name: '赵六16', role: '开发工程师', sex: '女', age: 20, address: '上海市浦东新区' },
      { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, address: '上海市浦东新区' },
      { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, address: '上海市浦东新区' },
      { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, address: '上海市浦东新区' },
      { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区' }
    ]

    const colFixeds: Record<string, VxeColumnPropTypes.Fixed> = {
      col0: '',
      col1: '',
      col4: '',
      col5: ''
    }

    return {
      tableData,
      colFixeds
    }
  },
  methods: {
    toggleFixedColumn (prop: string, type: VxeColumnPropTypes.Fixed) {
      this.colFixeds[prop] = this.colFixeds[prop] ? null : type
    }
  }
})
</script>
