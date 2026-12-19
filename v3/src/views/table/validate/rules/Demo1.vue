<template>
  <div>
    <div>
      <vxe-button status="primary" @click="setRule1">修改规则1</vxe-button>
      <vxe-button status="primary" @click="setRule2">修改规则2</vxe-button>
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
      <vxe-column type="checkbox" width="60" fixed="left"></vxe-column>
      <vxe-column type="seq" width="70" fixed="left"></vxe-column>
      <vxe-column field="name" title="姓名" width="100" fixed="left" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-colgroup field="group1" title="基础信息">
        <vxe-column field="nickname" title="昵称" min-width="260" :edit-render="{name: 'VxeInput'}"></vxe-column>
        <vxe-column field="role" title="岗位" min-width="260" :edit-render="{name: 'VxeInput'}"></vxe-column>
      </vxe-colgroup>
      <vxe-column field="sex" title="性别" min-width="300" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="attr1" title="Attr1" min-width="250" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="attr2" title="Attr2" min-width="300" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="address" title="地址" min-width="500" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="age" title="年龄" min-width="200" :edit-render="{name: 'VxeInput'}"></vxe-column>
      <vxe-column field="date" title="日期" width="160" fixed="right" :edit-render="{name: 'VxeInput'}"></vxe-column>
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
  age: number | null
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: null, address: '上海市浦东新区' },
      { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '', age: null, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '', role: '', sex: '1', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
    ]

    const validRules: VxeTablePropTypes.EditRules<RowVO> = {
      name: [
        { required: true, message: '必须填写' }
      ],
      nickname: [
        { required: true, message: '必须填写' }
      ],
      role: [
        { required: true, message: '必须填写' }
      ],
      age: [
        { required: true, message: '必须填写' }
      ],
      date: [
        { required: true, message: '必须填写' }
      ]
    }

    return {
      tableData,
      validRules
    }
  },
  methods: {
    setRule1 () {
      this.validRules = {
        name: [
          { required: true, message: '必须填写' }
        ],
        nickname: [
          { required: true, message: '必须填写' }
        ],
        role: [
          { required: true, message: '必须填写' }
        ],
        age: [
          { required: true, message: '必须填写' }
        ],
        date: [
          { required: true, message: '必须填写' }
        ]
      }
    },
    setRule2 () {
      this.validRules = {
        nickname: [
          { required: true, message: '必须填写' }
        ],
        role: [
          { required: true, message: '必须填写' }
        ],
        age: [
          { required: true, message: '必须填写' }
        ]
      }
    },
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
