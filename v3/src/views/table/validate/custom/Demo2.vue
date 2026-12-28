<template>
  <div>
    <div>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
      <vxe-button @click="fullValidEvent">校验全量数据</vxe-button>
    </div>

    <vxe-table
      border
      show-overflow
      keep-source
      height="300"
      ref="tableRef"
      :data="tableData"
      :edit-rules="validRules"
      :edit-config="{trigger: 'click', mode: 'cell', showStatus: true}">
      <vxe-column type="checkbox" width="60"></vxe-column>
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="role" title="岗位" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="sex" title="性别" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="age" title="年龄" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="date" title="日期" :edit-render="{name: 'VxeInput'}"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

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
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '', role: '', sex: '1', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
    ]

    const validRules: VxeTablePropTypes.EditRules<RowVO> = {
      name: [
        { required: true, content: '必须填写' },
        {
          validator ({ row, column, cellValue }) {
            console.log(row.id + '触发校验：' + column.field)
            if (cellValue && (cellValue.length < 3 || cellValue.length > 50)) {
              return new Error('名称长度在 3 到 50 个字符之间')
            }
          }
        }
      ],
      role: [
        {
          validator ({ column, row }) {
            console.log(row.id + '触发校验：' + column.field)
            const cellValue = row.role
            // 模拟服务端校验
            return new Promise((resolve, reject) => {
              setTimeout(() => {
                if (cellValue && !['开发工程师', '测试工程师', '产品经理'].includes(cellValue)) {
                  reject(new Error('角色不正确'))
                } else {
                  resolve()
                }
              }, 100)
            })
          }
        }
      ]
    }

    return {
      tableData,
      validRules
    }
  },
  methods: {
    async validEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const errMap = await $table.validate()
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    },
    async fullValidEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance<RowVO>
      if ($table) {
        const errMap = await $table.validate(true)
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    }
  }
})
</script>
