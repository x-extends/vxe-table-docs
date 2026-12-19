<template>
  <div>
    <p>
      <vxe-button @click="getInsertEvent">获取新增</vxe-button>
      <vxe-button @click="getRemoveEvent">获取删除</vxe-button>
      <vxe-button @click="getUpdateEvent">获取修改</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions" @menu-click="menuClickEvent">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text"></vxe-input>
      </template>
      <template #sex_default="{ row }">
        <span>{{ formatSex(row) }}</span>
      </template>
      <template #sex_edit="{ row }">
        <vxe-select v-model="row.sex" transfer>
          <vxe-option v-for="item in sexList" :key="item.value" :value="item.value" :label="item.label"></vxe-option>
        </vxe-select>
      </template>
      <template #age_edit="{ row }">
        <vxe-number-input v-model="row.age" type="number"></vxe-number-input>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps, VxeWithRequired } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  sex2: string[]
  num1: number
  age: number
  address: string
  date12: string
  date13: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeWithRequired<VxeGridProps<RowVO>, 'data'> = {
      border: true,
      showOverflow: true,
      keepSource: true,
      height: 400,
      columnConfig: { resizable: true },
      loading: false,
      menuConfig: {
        header: {
          options: [
            [
              { code: 'hideColumn', name: '隐藏列', disabled: false },
              { code: 'showAllColumn', name: '取消所有隐藏列', disabled: false }
            ]
          ]
        },
        body: {
          options: [
            [
              { code: 'copy', name: '复制', prefixConfig: { icon: 'vxe-icon-copy' }, disabled: false },
              { code: 'reload', name: '刷新', disabled: false },
              { code: 'insertAt', name: '插入', disabled: false },
              { code: 'remove', name: '删除', disabled: false },
              { code: 'save', name: '保存', prefixConfig: { icon: 'vxe-icon-save' }, disabled: false }
            ]
          ]
        },
        visibleMethod ({ options, column }) {
          const isDisabled = !column
          options.forEach(list => {
            list.forEach(item => {
              item.disabled = isDisabled
            })
          })
          return true
        }
      },
      editConfig: { trigger: 'click', mode: 'row', showStatus: true },
      columns: [
        { type: 'seq', width: 60 },
        { field: 'name', title: '姓名', editRender: { autoFocus: true }, slots: { edit: 'name_edit' } },
        { field: 'sex', title: '性别', editRender: {}, slots: { default: 'sex_default', edit: 'sex_edit' } },
        { field: 'age', title: '年龄', editRender: {}, slots: { edit: 'age_edit' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '深圳市南山区', date12: '2020-09-10', date13: '' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['1'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04' }
      ]
    }

    return {
      sexList: [
        { label: '', value: '' },
        { label: '男', value: '1' },
        { label: '女', value: '0' }
      ],
      gridOptions
    }
  },
  mounted () {
    this.findList()
  },
  methods: {
    formatSex (row: RowVO) {
      if (row.sex === '1') {
        return '男'
      }
      if (row.sex === '0') {
        return '女'
      }
      return ''
    },
    findList () {
      this.gridOptions.loading = true
      this.gridOptions.data = []
      setTimeout(() => {
        const list = [
          { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '' },
          { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20' },
          { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '深圳市南山区', date12: '2020-09-10', date13: '' },
          { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['0'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04' },
          { id: 10005, name: '张三5', nickname: 'T5', role: '设计师', sex: '1', sex2: ['1'], num1: 18, age: 26, address: '深圳市南山区', date12: '', date13: '' },
          { id: 10006, name: '李四6', nickname: 'T6', role: '设计师', sex: '1', sex2: ['1'], num1: 35, age: 28, address: '北京市朝阳区', date12: '', date13: '2020-09-04' },
          { id: 10007, name: '王五7', nickname: 'T7', role: '设计师', sex: '1', sex2: ['1'], num1: 11, age: 24, address: '北京市朝阳区', date12: '2020-08-10', date13: '2020-04-22' },
          { id: 10008, name: '赵六8', nickname: 'T8', role: '设计师', sex: '0', sex2: ['1'], num1: 30, age: 21, address: '深圳市南山区', date12: '', date13: '' },
          { id: 10009, name: '张三9', nickname: 'T9', role: '设计师', sex: '1', sex2: ['0'], num1: 25, age: 31, address: '广州市天河区', date12: '', date13: '2020-04-10' },
          { id: 100010, name: '李四10', nickname: 'T10', role: '设计师', sex: '1', sex2: ['1'], num1: 30, age: 29, address: '北京市朝阳区', date12: '2020-04-18', date13: '2020-04-10' }
        ]
        this.gridOptions.data = list
        this.gridOptions.loading = false
      }, 500)
    },
    getInsertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const insertRecords = $grid.getInsertRecords()
        VxeUI.modal.alert(insertRecords.length)
      }
    },
    getRemoveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const removeRecords = $grid.getRemoveRecords()
        VxeUI.modal.alert(removeRecords.length)
      }
    },
    getUpdateEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const updateRecords = $grid.getUpdateRecords()
        VxeUI.modal.alert(updateRecords.length)
      }
    },
    menuClickEvent ({ menu, row, column }: any) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        switch (menu.code) {
          case 'hideColumn':
            $grid.hideColumn(column)
            break
          case 'showAllColumn':
            $grid.resetColumn(true)
            break
          case 'copy':
            if (VxeUI.clipboard.copy(row[column.field])) {
              VxeUI.modal.message({ content: '已复制到剪贴板！', status: 'success' })
            }
            break
          case 'reload':
            this.findList()
            break
          case 'insertAt':
            $grid.insertAt({}, row || -1).then(({ row }) => {
              $grid.setEditCell(row, column || 'name')
            })
            break
          case 'remove':
            $grid.remove(row)
            break
          case 'save':
            VxeUI.modal.message({ content: '保存成功', status: 'success' })
            this.findList()
            break
        }
      }
    }
  }
})
</script>
