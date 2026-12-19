<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #imgUrl="{ row }">
        <img :src="row.imgUrl" style="width: 100%;" />
      </template>

      <template #action="{ row }">
        <vxe-button mode="text" status="primary" @click="updateImg(row)">随机设置图片</vxe-button>
        <vxe-button mode="text" status="success" @click="updateRowHeight(row)">刷新行高</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps } from 'vxe-table'
import XEUtils from 'xe-utils'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
  imgUrl: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      rowConfig: {
        resizable: true
      },
      cellConfig: {
        height: 100
      },
      columns: [
        { type: 'seq', width: 70, rowResize: true },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' },
        { field: 'imgUrl', title: '图片', width: 100, slots: { default: 'imgUrl' } },
        { title: '操作', width: 220, slots: { default: 'action' } }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区', imgUrl: 'https://vxeui.com/resource/img/fj579.png' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区', imgUrl: 'https://vxeui.com/resource/img/546.gif' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '上海市浦东新区', imgUrl: 'https://vxeui.com/resource/img/fj586.png' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    updateImg (row: RowVO) {
      row.imgUrl = XEUtils.sample([
        'https://vxeui.com/resource/img/fj586.png',
        'https://vxeui.com/resource/img/fj581.jpeg',
        'https://vxeui.com/resource/img/fj562.png',
        'https://vxeui.com/resource/img/bq475.gif'
      ])
    },
    updateRowHeight (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.recalcRowHeight(row)
      }
    }
  }
})
</script>
