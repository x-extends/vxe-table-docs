<template>
  <div>
    <vxe-toolbar ref="toolbarRef" custom></vxe-toolbar>
    <vxe-table
      border
      id="myCustomStorage2"
      ref="tableRef"
      :custom-config="customConfig"
      :column-config="columnConfig"
      :column-drag-config="columnDragConfig"
      :data="tableData">
      <vxe-column field="seq" type="seq" width="90"></vxe-column>
      <vxe-column field="name" title="姓名"></vxe-column>
      <vxe-colgroup field="group1" title="分组1">
        <vxe-column field="nickname" title="昵称"></vxe-column>
        <vxe-column field="role" title="role"></vxe-column>
      </vxe-colgroup>
      <vxe-colgroup field="group3" title="分组3">
        <vxe-column field="sex" title="性别"></vxe-column>
        <vxe-column field="attr1" title="Attr1"></vxe-column>
        <vxe-colgroup field="group4" title="分组4">
          <vxe-column field="age" title="年龄"></vxe-column>
          <vxe-column field="attr4" title="Attr4"></vxe-column>
          <vxe-column field="attr8" title="Attr8"></vxe-column>
        </vxe-colgroup>
      </vxe-colgroup>
      <vxe-column field="address" title="address"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeTablePropTypes, VxeToolbarInstance, VxeTableInstance, VxeTableDefines } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

// 模拟保存接口
const saveCustomSetting = (storeData: VxeTableDefines.CustomStoreData) => {
  return new Promise<void>(resolve => {
    setTimeout(() => {
      console.log(storeData)
      VxeUI.modal.message({
        status: 'success',
        content: '保存成功'
      })
      resolve()
    }, 200)
  })
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, address: '深圳市南山区' }
    ]

    const customConfig: VxeTablePropTypes.CustomConfig = {
      storage: true,
      immediate: true,
      updateStore ({ storeData }) {
        // 模拟异步，实现服务端保存
        return saveCustomSetting(storeData)
      }
    }

    const columnConfig: VxeTablePropTypes.ColumnConfig = {
      drag: true,
      resizable: true
    }

    const columnDragConfig: VxeTablePropTypes.ColumnDragConfig = {
      isPeerDrag: true,
      isCrossDrag: true,
      isToChildDrag: true
    }

    return {
      tableData,
      customConfig,
      columnConfig,
      columnDragConfig
    }
  },
  mounted () {
    const $table = this.$refs.tableRef as VxeTableInstance
    const $toolbar = this.$refs.toolbarRef as VxeToolbarInstance
    if ($table && $toolbar) {
      $table.connect($toolbar)
    }
  }
})
</script>
