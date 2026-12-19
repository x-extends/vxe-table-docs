<template>
  <div>
    <vxe-grid v-bind="gridOptions">
      <template #expand_content="{ row }">
        <div class="expand-wrapper">
          <vxe-grid v-bind="childGridOptions" :data="row.childList"></vxe-grid>
        </div>
      </template>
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
  address: string
  childList?: RowVO[]
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 500,
      rowConfig: {
        keyField: 'id'
      },
      columns: [
        { type: 'seq', width: 70, fixed: 'left' },
        { type: 'expand', width: 60, fixed: 'left', slots: { content: 'expand_content' } },
        { field: 'name', title: '姓名', minWidth: 400 },
        { field: 'sex', title: '性别', minWidth: 250 },
        { field: 'age', title: '年龄', minWidth: 300 },
        { field: 'attr1', title: 'Attr1', minWidth: 300 },
        { field: 'attr2', title: 'Attr2', minWidth: 600 },
        { field: 'attr3', title: 'Attr3', minWidth: 400 },
        { field: 'address', title: '地址', width: 200, fixed: 'right' }
      ],
      data: [
        {
          id: 10001,
          name: '张三1',
          role: '开发工程师',
          sex: '男',
          age: 28,
          address: '上海市浦东新区',
          childList: [
            { id: 10011, name: '赵六112', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
            { id: 10012, name: '李四134 134134134134134134134134', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' }
          ]
        },
        {
          id: 10002,
          name: '李四2',
          role: '测试工程师',
          sex: '女',
          age: 22,
          address: '广州市天河区',
          childList: [
            { id: 10021, name: '张三233 233233233233233', role: '设计师', sex: '男', age: 34, address: 'test 234324' }
          ]
        },
        {
          id: 10003,
          name: '王五3',
          role: '产品经理',
          sex: '男',
          age: 32,
          address: '上海市浦东新区',
          childList: [
            { id: 10031, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: 'test rtyty' },
            { id: 10032, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10033, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
            { id: 10034, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
            { id: 10035, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区' },
            { id: 10036, name: '李四3214', role: '开发工程师', sex: '女', age: 49, address: '广州市天河区' },
            { id: 10037, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' }
          ]
        },
        {
          id: 10004,
          name: '赵六4',
          role: '设计师',
          sex: '女',
          age: 24,
          address: '上海市浦东新区',
          childList: [
            { id: 10041, name: '赵六456456 456456456456456456', role: '设计师', sex: '男', age: 19, address: 'test 3444444' },
            { id: 10042, name: '张三457', role: '测试工程师', sex: '女', age: 29, address: 'rtyty sdfsdf' }
          ]
        },
        {
          id: 10005,
          name: '张三5',
          role: '产品经理',
          sex: '男',
          age: 62,
          address: '广州市天河区',
          childList: [
            { id: 10051, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: 'test rtyty' },
            { id: 10052, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10053, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
            { id: 10054, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
            { id: 10055, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区' },
            { id: 10056, name: '李四3214', role: '开发工程师', sex: '女', age: 49, address: '广州市天河区' },
            { id: 10057, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' },
            { id: 10058, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
          ]
        },
        {
          id: 10006,
          name: '李四6',
          role: '产品经理',
          sex: '男',
          age: 43,
          address: '广州市天河区',
          childList: [
            { id: 10061, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: 'test rtyty' },
            { id: 10062, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10063, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
            { id: 10064, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
            { id: 10065, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区' },
            { id: 10067, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' },
            { id: 10068, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
          ]
        },
        {
          id: 10007,
          name: '王五7',
          role: '产品经理',
          sex: '男',
          age: 48,
          address: '广州市天河区',
          childList: [
            { id: 10071, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: 'test rtyty' },
            { id: 10072, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10073, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
            { id: 10074, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
            { id: 10075, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区' },
            { id: 10076, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' },
            { id: 10077, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
          ]
        },
        {
          id: 10008,
          name: '赵六8',
          role: '产品经理',
          sex: '男',
          age: 44,
          address: '广州市天河区',
          childList: [
            { id: 10081, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10082, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
            { id: 10083, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
            { id: 10084, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' },
            { id: 10085, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
          ]
        },
        {
          id: 10009,
          name: '张三9',
          role: '产品经理',
          sex: '男',
          age: 44,
          address: '广州市天河区',
          childList: [
            { id: 10091, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10092, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
            { id: 10093, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' },
            { id: 10094, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
          ]
        },
        {
          id: 10010,
          name: '李四10',
          role: '产品经理',
          sex: '男',
          age: 44,
          address: '广州市天河区',
          childList: [
            { id: 10101, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
            { id: 10102, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
            { id: 10103, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
          ]
        }
      ]
    }

    const childGridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 200,
      columns: [
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ]
    }

    return {
      gridOptions,
      childGridOptions
    }
  }
})
</script>

<style lang="scss" scoped>
.expand-wrapper {
  padding: 16px;
}
</style>
