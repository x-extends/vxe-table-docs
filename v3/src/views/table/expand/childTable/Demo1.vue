<template>
  <div>
    <vxe-table
      border
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column type="expand" width="60">
        <template #content="{ row }">
          <div class="expand-wrapper">
            <vxe-table border :data="row.childList" height="200">
              <vxe-column field="name" title="姓名"></vxe-column>
              <vxe-column field="sex" title="性别"></vxe-column>
              <vxe-column field="age" title="年龄"></vxe-column>
            </vxe-table>
          </div>
        </template>
      </vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-column field="sex" title="性别"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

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
    const tableData: RowVO[] = [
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
          { id: 10021, name: '张三233 233233233233233', role: '设计师', sex: '男', age: 34, address: '这是一段地址文本' }
        ]
      },
      {
        id: 10003,
        name: '王五3',
        role: '产品经理',
        sex: '男',
        age: 32,
        address: '深圳市南山区',
        childList: [
          { id: 10031, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: '这是一段地址文本' },
          { id: 10032, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
          { id: 10032, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
          { id: 10033, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
          { id: 10034, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区' },
          { id: 10035, name: '李四3214', role: '开发工程师', sex: '女', age: 49, address: '广州市天河区' },
          { id: 10036, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' }
        ]
      },
      {
        id: 10004,
        name: '赵六4',
        role: '设计师',
        sex: '女',
        age: 24,
        address: '深圳市南山区',
        childList: [
          { id: 10041, name: '赵六456456 456456456456456456', role: '设计师', sex: '男', age: 19, address: '这是一段地址文本' },
          { id: 10042, name: '张三457', role: '测试工程师', sex: '女', age: 29, address: '这是一段地址文本' }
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
          { id: 10031, name: '李四366 366 366 366366366366', role: '测试工程师', sex: '男', age: 76, address: '这是一段地址文本' },
          { id: 10032, name: '张三345', role: '开发工程师', sex: '女', age: 56, address: '广州市天河区' },
          { id: 10032, name: '张三361 361 361361361361361361361361361361361361', role: '测试工程师', sex: '女', age: 21, address: '广州市天河区' },
          { id: 10033, name: '王五367', role: '开发工程师', sex: '女', age: 28, address: '广州市天河区' },
          { id: 10034, name: '张三3213', role: '测试工程师', sex: '男', age: 35, address: '广州市天河区' },
          { id: 10035, name: '李四3214', role: '开发工程师', sex: '女', age: 49, address: '广州市天河区' },
          { id: 10036, name: '赵六3216', role: '测试工程师', sex: '男', age: 58, address: '广州市天河区' },
          { id: 10037, name: '张三3217', role: '测试工程师', sex: '男', age: 49, address: '广州市天河区' }
        ]
      }
    ]

    return {
      tableData
    }
  }
})
</script>

<style lang="scss" scoped>
.expand-wrapper {
  padding: 16px;
}
</style>
