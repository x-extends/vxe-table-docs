<template>
  <div>
    <vxe-radio-group v-model="printConfig.widthMode">
      <vxe-radio checked-value="" content="默认"></vxe-radio>
      <vxe-radio checked-value="auto" content="自适应"></vxe-radio>
      <vxe-radio checked-value="scale" content="等比例"></vxe-radio>
    </vxe-radio-group>
    <vxe-button status="primary" @click="printEvent">直接打印</vxe-button>
    <vxe-button status="primary" @click="openEvent">高级打印</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeGridProps, VxeTablePropTypes } from 'vxe-table'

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
    const printConfig: VxeTablePropTypes.PrintConfig = {
      widthMode: ''
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      height: 400,
      columnConfig: {
        resizable: true
      },
      printConfig,
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300 },
        { field: 'role', title: '岗位', width: 100 },
        { field: 'sex', title: '性别', width: 100 },
        { field: 'address', title: '地址', width: 100 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '设计师', sex: '女', age: 24, address: '广州市天河区' },
        { id: 10008, name: '赵六8', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10009, name: '张三9', role: '设计师', sex: '女', age: 24, address: '广州市天河区' },
        { id: 10010, name: '李四10', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10011, name: '王五11', role: '设计师', sex: '女', age: 38, address: '上海市浦东新区' },
        { id: 10012, name: '赵六12', role: '设计师', sex: '女', age: 39, address: '上海市浦东新区' },
        { id: 10013, name: '张三13', role: '开发工程师', sex: '女', age: 35, address: '上海市浦东新区' },
        { id: 10014, name: '李四14', role: '设计师', sex: '女', age: 30, address: '上海市浦东新区' },
        { id: 10015, name: '王五15', role: '设计师', sex: '女', age: 27, address: '上海市浦东新区' },
        { id: 10016, name: '赵六16', role: '产品经理', sex: '女', age: 24, address: '广州市天河区' },
        { id: 10017, name: '张三17', role: '设计师', sex: '女', age: 27, address: '上海市浦东新区' },
        { id: 10018, name: '李四18', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区 abc' },
        { id: 10019, name: '王五19', role: '开发工程师', sex: '女', age: 26, address: '上海市浦东新区' },
        { id: 10020, name: '赵六20', role: '设计师', sex: '女', age: 19, address: '上海市浦东新区' },
        { id: 10021, name: '张三21', role: '设计师', sex: '女', age: 57, address: '上海市浦东新区' },
        { id: 10022, name: '李四22', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10023, name: '王五23', role: '设计师', sex: '女', age: 65, address: '上海市浦东新区' },
        { id: 10024, name: '赵六24', role: '开发工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10025, name: '张三25', role: '开发工程师', sex: '女', age: 45, address: '上海市浦东新区' },
        { id: 10026, name: '李四26', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10027, name: '王五27', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10028, name: '赵六28', role: '开发工程师', sex: '女', age: 44, address: '广州市天河区' },
        { id: 10029, name: '张三29', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10030, name: '李四30', role: '设计师', sex: '女', age: 33, address: '上海市浦东新区' },
        { id: 10031, name: '王五31', role: '测试工程师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10032, name: '赵六32', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' },
        { id: 10033, name: '张三33', role: '测试工程师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10034, name: '李四34', role: '设计师', sex: '女', age: 32, address: '广州市天河区' },
        { id: 10035, name: '王五35', role: '设计师', sex: '女', age: 29, address: '上海市浦东新区' },
        { id: 10036, name: '赵六36', role: '产品经理', sex: '女', age: 24, address: '上海市浦东新区 abchai' },
        { id: 10037, name: '张三37', role: '开发工程师', sex: '女', age: 49, address: '上海市浦东新区' },
        { id: 10038, name: '李四38', role: '设计师', sex: '女', age: 48, address: '广州市天河区' },
        { id: 10039, name: '王五39', role: '测试工程师', sex: '女', age: 43, address: '上海市浦东新区' },
        { id: 10040, name: '赵六40', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10041, name: '张三41', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10042, name: '李四42', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10043, name: '王五43', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10044, name: '赵六44', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10045, name: '张三45', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区 上海市浦东新区 上海市浦东新区上海市浦东新区 上海市浦东新区 上海市浦东新区' },
        { id: 10046, name: '李四46', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10047, name: '王五47', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10048, name: '赵六48', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10049, name: '张三49', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10050, name: '李四50', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10051, name: '王五51', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10052, name: '赵六52', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10053, name: '张三53', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10054, name: '李四54', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10055, name: '王五55', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10056, name: '赵六56', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10057, name: '张三57', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10058, name: '李四58', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10059, name: '王五59', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' },
        { id: 10060, name: '赵六60', role: '开发工程师', sex: '女', age: 37, address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', sex: '666', age: '999' }
      ]
    }

    return {
      gridOptions,
      printConfig
    }
  },
  methods: {
    printEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.print()
      }
    },
    openEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.openPrint()
      }
    }
  }
})
</script>
