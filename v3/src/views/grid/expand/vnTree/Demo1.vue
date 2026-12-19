<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #expand_content="{ row }">
        <div class="expand-wrapper">
          <vxe-grid v-bind="childGridOptions" :data="row.childList">
            <template #cell_two_checkbox="{ row: childRow }">
              <vxe-checkbox v-model="childRow.isChecked" :indeterminate="childRow.isHalf"  @change="changeTwoSelect(childRow, row)"></vxe-checkbox>
            </template>
          </vxe-grid>
        </div>
      </template>

      <template #head_one_checkbox>
        <vxe-checkbox v-model="isAllChecked" :indeterminate="isAllHalf" @change="selectAllEvent"></vxe-checkbox>
      </template>
      <template #cell_one_checkbox="{ row }">
        <vxe-checkbox v-model="row.isChecked" :indeterminate="row.isHalf" @change="changeOneSelect(row)"></vxe-checkbox>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  isChecked: boolean
  isHalf: boolean
  childList?: RowVO[]
}

export default Vue.extend({
  data () {
    const isAllChecked = false
    const isAllHalf = false

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 600,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'checkbox', width: 60, slots: { default: 'cell_one_checkbox', header: 'head_one_checkbox' } },
        { type: 'expand', width: 60, slots: { content: 'expand_content' } },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        {
          id: 10001,
          name: '张三1',
          role: '开发工程师',
          sex: '男',
          age: 28,
          address: '上海市浦东新区',
          isChecked: false,
          isHalf: false,
          childList: [
            { id: 10011, name: '赵六112', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', isChecked: false, isHalf: false },
            { id: 10012, name: '李四134 134134134134134134134134', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', isChecked: false, isHalf: false }
          ]
        },
        {
          id: 10002,
          name: '李四2',
          role: '测试工程师',
          sex: '女',
          age: 22,
          address: '广州市天河区',
          isChecked: false,
          isHalf: false,
          childList: [
            { id: 10021, name: '张三233 233233233233233', role: '设计师', sex: '男', age: 34, address: 'test 234324', isChecked: false, isHalf: false }
          ]
        },
        {
          id: 10003,
          name: '王五3',
          role: '产品经理',
          sex: '男',
          age: 32,
          address: '上海市浦东新区',
          isChecked: false,
          isHalf: false,
          childList: [
            { id: 10031, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: 'test rtyty', isChecked: false, isHalf: false },
            { id: 10032, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10032, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10033, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10034, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10035, name: '李四3214', role: '开发工程师', sex: '女', age: 49, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10036, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区', isChecked: false, isHalf: false }
          ]
        },
        {
          id: 10004,
          name: '赵六4',
          role: '设计师',
          sex: '女',
          age: 24,
          address: '上海市浦东新区',
          isChecked: false,
          isHalf: false,
          childList: [
            { id: 10041, name: '赵六456456 456456456456456456', role: '设计师', sex: '男', age: 19, address: 'test 3444444', isChecked: false, isHalf: false },
            { id: 10042, name: '张三457', role: '测试工程师', sex: '女', age: 29, address: 'rtyty sdfsdf', isChecked: false, isHalf: false }
          ]
        },
        {
          id: 10005,
          name: '张三5',
          role: '产品经理',
          sex: '男',
          age: 62,
          address: '广州市天河区',
          isChecked: false,
          isHalf: false,
          childList: [
            { id: 10031, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: 'test rtyty', isChecked: false, isHalf: false },
            { id: 10032, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10032, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10033, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10034, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10035, name: '李四3214', role: '开发工程师', sex: '女', age: 49, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10036, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区', isChecked: false, isHalf: false },
            { id: 10037, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区', isChecked: false, isHalf: false }
          ]
        }
      ]
    }

    const childGridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 200,
      columns: [
        { field: 'checkbox', width: 60, slots: { default: 'cell_two_checkbox' } },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '岗位' },
        { field: 'address', title: '地址' }
      ]
    }

    return {
      isAllChecked,
      isAllHalf,
      gridOptions,
      childGridOptions
    }
  },
  methods: {
    selectAllEvent () {
      const { data = [] } = this.gridOptions
      this.isAllHalf = false
      XEUtils.eachTree(data, row => {
        row.isChecked = this.isAllChecked
        row.isHalf = false
      }, { children: 'childList' })
    },
    changeOneSelect (row: RowVO) {
      row.isHalf = false
      XEUtils.eachTree(row.childList, childRow => {
        childRow.isChecked = row.isChecked
      }, { children: 'childList' })
      this.checkOneSelectStatus()
    },
    checkOneSelectStatus () {
      const { data = [] } = this.gridOptions
      this.isAllChecked = XEUtils.every(data, row => row.isChecked)
      this.isAllHalf = !this.isAllChecked && XEUtils.some(data, row => row.isChecked || row.isHalf)
    },
    changeTwoSelect (childRow: RowVO, row: RowVO) {
      const { childList = [] } = row
      row.isChecked = XEUtils.every(childList, chidlRow => chidlRow.isChecked)
      row.isHalf = !row.isChecked && XEUtils.some(childList, chidlRow => chidlRow.isChecked)
      this.checkOneSelectStatus()
    }
  }
})
</script>

<style lang="scss" scoped>
.expand-wrapper {
  padding: 16px;
}
</style>
