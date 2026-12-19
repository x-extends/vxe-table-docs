<template>
  <div>
    <vxe-button @click="importEvent">高级导入</vxe-button>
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
  age: number
  address: string
}

// 模拟接口上传附件导入
const importFileApi = (file: File) => {
  // 模拟后端接口
  console.log(file)
  return new Promise<RowVO[]>(resolve => {
    setTimeout(() => {
      VxeUI.modal.message({
        content: '导入2条成功',
        status: 'success'
      })
      resolve([
        { id: Date.now(), name: `张三_${Date.now()}`, role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: Date.now(), name: `张三_${Date.now()}`, role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' }
      ])
    }, 1000)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      height: 500,
      importConfig: {
        remote: true,
        async importMethod ({ file }) {
          const rest = await importFileApi(file)
          // 自定义处理数据
          gridOptions.data = rest
        }
      },
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    importEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.openImport()
      }
    }
  }
})
</script>
