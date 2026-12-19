<template>
  <div>
    <div>
      <vxe-button status="primary" @click="saveAllEvent">保存</vxe-button>
    </div>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <vxe-button status="primary" mode="text" @click="setNameField(row)">修改name</vxe-button>
        <vxe-button status="primary" mode="text" @click="setOtherField(row)">修改nickname</vxe-button>
        <vxe-button v-if="hasUpdateStatus(row)" status="success" mode="text" @click="saveRowEvent(row)" :loading="row.loading">局部保存</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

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
  loading: boolean
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      loading: false,
      showOverflow: true,
      keepSource: true,
      height: 500,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'cell',
        showStatus: true
      },
      editDirtyConfig: {
        extraFields: ['nickname']
      },
      editRules: {
        name: [
          { required: true, message: '必须填写' }
        ],
        role: [
          { required: true, message: '必须填写' }
        ]
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名', sortable: true, editRender: { name: 'VxeInput' } },
        { field: 'role', title: '岗位', sortable: true, editRender: { name: 'VxeInput' } },
        { field: 'sex', title: '性别', editRender: { name: 'VxeInput' } },
        { field: 'age', title: '年龄', editRender: { name: 'VxeInput' } },
        { field: 'date', title: '日期', editRender: { name: 'VxeDatePicker' } },
        { field: 'action', title: '操作', width: 300, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '', loading: false },
        { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20', loading: false },
        { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '上海市浦东新区', date12: '2020-09-10', date13: '', loading: false },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['1'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04', loading: false }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    setNameField (row: RowVO) {
      row.name = 'Name' + Date.now()
    },
    setOtherField (row: RowVO) {
      row.nickname = 'xxx' + Date.now()
    },
    hasUpdateStatus (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        return $grid.isUpdateByRow(row)
      }
    },
    saveRowEvent (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        if ($grid.isUpdateByRow(row)) {
          row.loading = true
          // 模拟异步
          setTimeout(() => {
            row.loading = false
            // 保存完成后将行恢复到初始状态
            $grid.reloadRow(row, {})
            VxeUI.modal.message({ content: '保存成功！', status: 'success' })
          }, 300)
        } else {
          VxeUI.modal.message({ content: '数据未改动！', status: 'info' })
        }
      }
    },
    async saveAllEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const { insertRecords, removeRecords, updateRecords } = $grid.getRecordset()
        console.log(JSON.stringify(this.gridOptions.data))
        if (insertRecords.length || insertRecords.length || removeRecords.length) {
          const type = await VxeUI.modal.confirm(`新增：${insertRecords.length} 更新：${updateRecords.length} 删除：${removeRecords.length}`)
          if (type === 'confirm') {
            this.gridOptions.loading = true
            // 默认异步
            setTimeout(() => {
              this.gridOptions.loading = false
              // 保存完成后重新刷新数据
              this.gridOptions.data = [
                { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '', loading: false },
                { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20', loading: false },
                { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '上海市浦东新区', date12: '2020-09-10', date13: '', loading: false },
                { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['1'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04', loading: false }
              ]
            }, 300)
          }
        } else {
          VxeUI.modal.alert('数据未改动')
        }
      }
    }
  }
})
</script>
