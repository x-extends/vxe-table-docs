<template>
  <div>
    <div>
      <vxe-button @click="validEvent">校验变动数据</vxe-button>
      <vxe-button @click="fullValidEvent">校验全量数据</vxe-button>
    </div>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeSelectProps } from 'vxe-pc-ui'
import { VxeUI, VxeGridProps, VxeGridInstance, VxeColumnPropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  roleList: string[]
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const roleListEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeSelectProps> = {
      name: 'VxeSelect',
      props: {
        multiple: true
      },
      options: [
        { label: '开发工程师', value: 'develop' },
        { label: '测试工程师', value: 'test' },
        { label: '产品经理', value: 'pm' }
      ]
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      height: 300,
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      editRules: {
        roleList: [
          { required: true, type: 'array', message: '至少选一个' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', editRender: { name: 'VxeInput' } },
        { field: 'roleList', title: '岗位', editRender: roleListEditRender },
        { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } },
        { field: 'date', title: '日期', editRender: { name: 'VxeInput' } }
      ],
      data: [
        { id: 10001, name: '张三1', roleList: ['develop'], sex: '0', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '', roleList: ['develop', 'test'], sex: '1', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', roleList: ['pm'], sex: '', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', roleList: ['develop'], sex: '', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '', roleList: [], sex: '1', age: 30, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', roleList: ['pm'], sex: '1', age: 21, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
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
