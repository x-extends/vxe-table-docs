<template>
  <div>
    <vxe-grid
      v-bind="gridOptions"
      @edit-activated="editActivatedEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const nameEditRender = {
      name: 'VxeInput',
      props: {
        disabled: false
      }
    }

    const sexEditRender = {
      name: 'VxeInput',
      props: {
        disabled: false
      }
    }

    const ageEditRender = {
      name: 'VxeNumberInput',
      props: {
        type: 'integer',
        disabled: false
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell'
      },
      columns: [
        { type: 'seq', width: 50 },
        { field: 'name', title: '姓名', editRender: nameEditRender },
        { field: 'sex', title: '性别', editRender: sexEditRender },
        { field: 'age', title: '年龄', editRender: ageEditRender },
        { field: 'address', title: '地址', editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '男', age: 28, address: '深圳市南山区' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: 'x1111', nickname: 'T3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '女', age: 23, address: '深圳市南山区' },
        { id: 10005, name: '张三5', nickname: 'T5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions,
      nameEditRender,
      sexEditRender,
      ageEditRender
    }
  },
  methods: {
    editActivatedEvent ({ row }) {
      // name 为 'x' 开头的列禁止编辑
      this.nameEditRender.props.disabled = (row.name || '').indexOf('x') === 0
      // age 小于 27 的列禁止编辑
      this.ageEditRender.props.disabled = row.age < 27
      // sex 值编辑为 1 的列禁止编辑
      this.sexEditRender.props.disabled = row.sex === '女'
    }
  }
})
</script>
