<template>
  <div>
    <vxe-table border show-overflow :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="imgUrl" title="头像" :cell-render="{name: 'VxeImage', props: { width: 36, height: 36 }}"></vxe-column>
      <vxe-column field="name" title="姓名" width="160">
        <template #default="{ row }">
          <vxe-button mode="text" @click="openDetail(row)">点击{{ row.name }}</vxe-button>
        </template>
      </vxe-column>
      <vxe-column field="sex" title="性别">
        <template #default="{ row }">
          <span>{{ formatSex(row) }}</span>
        </template>
      </vxe-column>
      <vxe-column field="num" title="Number"></vxe-column>
      <vxe-column field="age" title="年龄"></vxe-column>
      <vxe-column field="address" title="地址" width="200">
        <template #default="{ row }">
          <vxe-image src="https://vxeui.com/resource/img/546.gif" width="36" height="36"></vxe-image>
          <span>{{ row.address }}</span>
          <vxe-image src="https://n.sinaimg.cn/sinacn17/w120h120/20180314/89fc-fyscsmv5911424.gif" width="36" height="36"></vxe-image>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number
  imgUrl: string
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, imgUrl: 'https://vxeui.com/resource/img/fj577.jpg', address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, imgUrl: 'https://vxeui.com/resource/img/fj581.jpeg', address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, imgUrl: 'https://vxeui.com/resource/img/fj581.jpeg', address: '深圳市南山区' }
    ]

    return {
      tableData
    }
  },
  methods: {
    formatSex (row: RowVO) {
      return row.sex === '1' ? '男' : '女'
    },
    openDetail (row: RowVO) {
      VxeUI.modal.message({
        status: 'success',
        content: `点击了${row.name}`
      })
    }
  }
})
</script>
