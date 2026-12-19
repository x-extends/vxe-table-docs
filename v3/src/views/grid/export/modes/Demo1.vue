<template>
  <div>
    <vxe-button status="primary" @click="openEvent">点击导出</vxe-button>
    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI, VxeGridInstance, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  no1: string
  no2: string
}

// 模拟接口导出
const exportFileApi = (body: any) => {
  console.log('获取导出参数', body)
  return new Promise<void>(resolve => {
    setTimeout(() => {
      VxeUI.modal.message({
        content: '导出成功',
        status: 'success'
      })
      resolve()
    }, 800)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      exportConfig: {
        remote: true,
        modes: [
          { label: '自定义的数据', value: 'myData1' },
          { label: '自定义导出全表数据', value: 'myData2' },
          { label: '自定义导出当前数据', value: 'myData3' },
          { label: '自定义导出其他数据', value: 'myData4' }
        ],
        exportMethod ({ options }) {
          // 处理条件参数
          const body = {
            filename: options.filename,
            sheetName: options.sheetName,
            isHeader: options.isHeader,
            original: options.original,
            mode: options.mode,
            ids: options.mode === 'selected' ? options.data.map((item) => item.id) : [],
            fields: options.columns.map((column) => {
              return {
                field: column.field,
                title: column.title
              }
            })
          }
          return exportFileApi(body)
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'no1', title: 'NO1' },
        { field: 'no2', title: 'NO2 String', cellType: 'string' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', no1: '028', no2: '028' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', no1: '220', no2: '220' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', no1: '003200', no2: '003200' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', no1: '02040', no2: '02040' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    openEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.openExport()
      }
    }
  }
})
</script>
