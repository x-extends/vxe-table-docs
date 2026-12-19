<template>
  <div>
    <div>
      <vxe-button status="primary" @click="setRule1">修改规则1</vxe-button>
      <vxe-button status="primary" @click="setRule2">修改规则2</vxe-button>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
      <vxe-button @click="fullValidEvent">校验全量数据</vxe-button>
    </div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridProps, VxeGridInstance } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      height: 300,
      editConfig: {
        trigger: 'click',
        mode: 'cell',
        showStatus: true
      },
      editRules: {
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
      },
      columns: [
        { type: 'checkbox', fixed: 'left', width: 60 },
        { type: 'seq', fixed: 'left', width: 70 },
        { field: 'name', title: '姓名', fixed: 'left', width: 180, editRender: { name: 'VxeInput' } },
        {
          field: 'group1',
          title: '基础信息',
          children: [
            { field: 'nickname', title: '昵称', minWidth: 260, editRender: { name: 'VxeInput' } },
            { field: 'role', title: '岗位', minWidth: 260, editRender: { name: 'VxeInput' } }
          ]
        },
        { field: 'sex', title: '性别', minWidth: 300, editRender: { name: 'VxeInput' } },
        { field: 'attr1', title: 'Attr1', minWidth: 250, editRender: { name: 'VxeInput' } },
        { field: 'attr2', title: 'Attr2', minWidth: 300, editRender: { name: 'VxeInput' } },
        { field: 'address', title: '地址', minWidth: 500, editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', minWidth: 200, editRender: { name: 'VxeInput' } },
        { field: 'date', title: '日期', fixed: 'right', width: 160, editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: null, address: '上海市浦东新区' },
        { id: 10002, name: '', role: '测试工程师', sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '', age: null, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '', role: '', sex: '1', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '1', age: 21, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    setRule1 () {
      this.gridOptions.editRules = {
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
      this.gridOptions.editRules = {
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
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const errMap = await $grid.validate()
        if (errMap) {
          VxeUI.modal.message({ status: 'error', content: '校验不通过！' })
        } else {
          VxeUI.modal.message({ status: 'success', content: '校验成功！' })
        }
      }
    },
    async fullValidEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const errMap = await $grid.validate(true)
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
