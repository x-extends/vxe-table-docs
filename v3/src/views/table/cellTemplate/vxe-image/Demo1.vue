<template>
  <div>
    <vxe-table
      border
      show-overflow
      :data="tableData">
      <vxe-column type="seq" width="70"></vxe-column>
      <vxe-column field="name" title="姓名" min-width="200"></vxe-column>
      <vxe-column field="imgUrl" title="图片" width="80">
        <template #default="{ row }">
          <vxe-image :src="row.imgUrl" width="36" height="36"></vxe-image>
        </template>
      </vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface RowVO {
  id: number
  name: string
  role: string
  imgUrl: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' },
      { id: 10002, name: '李四2', role: '测试工程师', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' },
      { id: 10003, name: '王五3', role: '产品经理', imgUrl: 'https://vxeui.com/resource/img/fj577.jpg' }
    ]

    return {
      tableData
    }
  }
})
</script>
