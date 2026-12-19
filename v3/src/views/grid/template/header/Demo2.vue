<template>
  <div>
    <vxe-grid class="grid-jsx-header2" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      columns: [],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  created () {
    this.gridOptions.columns = [
      { type: 'seq', width: 70 },
      {
        field: 'name',
        title: '姓名',
        width: 200,
        slots: {
          header ({ column }) {
            return <div class="first-col">
              <div class="first-col-top">名称{column.field}</div>
              <div class="first-col-bottom">序号</div>
            </div>
          }
        }
      },
      {
        title: '分组1',
        children: [
          {
            field: 'sex',
            title: '性别',
            sortable: true,
            filters: [
              { label: '男', value: '1' },
              { label: '女', value: '0' }
            ],
            slots: {
              header: () => {
                return <span style="color: blue;">会覆列头功能</span>
              }
            }
          },
          { field: 'num', title: '数量' },
          { field: 'age', title: '年龄' }
        ],
        slots: {
          header ({ column }) {
            return <span style="color: red;">自定义列头{column.field}</span>
          }
        }
      },
      { field: 'address', title: '地址' }
    ]
  }
})
</script>

<style lang="scss">
.grid-jsx-header2 {
  .first-col {
    position: relative;
    height: 20px;
    color: orange;
    &:before {
      content: "";
      position: absolute;
      left: -22px;
      top: 9px;
      width: 222px;
      height: 1px;
      transform: rotate(25deg);
      background-color: #e8eaec;
    }
    .first-col-top {
      position: absolute;
      right: 4px;
      top: -10px;
    }
    .first-col-bottom {
      position: absolute;
      left: 4px;
      bottom: -10px;
    }
  }
}
</style>
