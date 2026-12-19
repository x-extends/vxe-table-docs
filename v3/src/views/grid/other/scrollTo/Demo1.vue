<template>
  <div>
    <div>
      <vxe-button @click="scrollColEvent('attr1')">定位 Attr1 列</vxe-button>
      <vxe-button @click="scrollColEvent('attr4')">定位 Attr4 列</vxe-button>
      <vxe-button @click="scrollColEvent('attr8')">定位 Attr8 列</vxe-button>
    </div>
    <div>
      <vxe-button @click="scrollStartRowEvent()">定位首行</vxe-button>
      <vxe-button @click="scrollEndRowEvent()">定位末行</vxe-button>
      <vxe-button @click="scrollRowEvent(gridOptions.data[3])">定位第4行</vxe-button>
      <vxe-button @click="scrollRowEvent(gridOptions.data[9])">定位第10行</vxe-button>
      <vxe-button @click="scrollRowEvent(gridOptions.data[15])">定位第16行</vxe-button>
    </div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  attr1: string
  attr2: string
  attr3: string
  attr4: string
  attr5: string
  attr6: string
  attr7: string
  attr8: string
  attr9: string
  attr10: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      showOverflow: true,
      height: 400,
      columns: [
        { type: 'seq', width: 70, fixed: 'left' },
        { field: 'name', title: '姓名', fixed: 'left', width: 200 },
        { field: 'role', title: '岗位', width: 300 },
        { field: 'attr1', title: 'Attr1', width: 400 },
        { field: 'attr2', title: 'Attr2', width: 300 },
        { field: 'attr3', title: 'Attr3', width: 700 },
        { field: 'attr4', title: 'Attr4', width: 600 },
        { field: 'attr5', title: 'Attr5', width: 500 },
        { field: 'attr6', title: 'Attr6', width: 400 },
        { field: 'attr7', title: 'Attr7', width: 200 },
        { field: 'attr8', title: 'Attr8', width: 500 },
        { field: 'attr9', title: 'Attr9', width: 600 },
        { field: 'attr10', title: 'Attr10', width: 500 },
        { field: 'age', title: '年龄', width: 200 },
        { field: 'sex', title: '性别', fixed: 'right', width: 100 },
        { field: 'address', title: '地址', fixed: 'right', width: 140 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10009, name: '张三9', role: '测试工程师', sex: '男', age: 26, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10010, name: '李四10', role: '开发工程师', sex: '男', age: 38, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10011, name: '王五11', role: '测试工程师', sex: '女', age: 29, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10012, name: '赵六12', role: '开发工程师', sex: '男', age: 27, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10013, name: '张三13', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10014, name: '李四14', role: '开发工程师', sex: '男', age: 34, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10015, name: '王五15', role: '测试工程师', sex: '男', age: 21, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10016, name: '赵六16', role: '开发工程师', sex: '女', age: 20, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10017, name: '张三17', role: '测试工程师', sex: '男', age: 31, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10018, name: '李四18', role: '开发工程师', sex: '女', age: 32, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10019, name: '王五19', role: '测试工程师', sex: '男', age: 37, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' },
        { id: 10020, name: '赵六20', role: '开发工程师', sex: '男', age: 41, address: '上海市浦东新区', attr1: '', attr2: '', attr3: '', attr4: '', attr5: '', attr6: '', attr7: '', attr8: '', attr9: '', attr10: '' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    scrollColEvent (field: string) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.scrollToColumn(field)
      }
    },
    scrollStartRowEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.scrollToStartRow()
      }
    },
    scrollEndRowEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.scrollToEndRow()
      }
    },
    scrollRowEvent (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.scrollToRow(row)
      }
    }
  }
})
</script>
