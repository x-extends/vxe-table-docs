<template>
  <div>
    <vxe-button @click="selectRowEvent(tableData[8], true)">选中张三9</vxe-button>
    <vxe-button @click="selectRowEvent(tableData[8], false)">取消选中张三9</vxe-button>

    <vxe-table
      ref="tableRef"
      border
      :data="tableData"
      :row-config="rowConfig"
      :tree-config="treeConfig"
      :checkbox-config="checkboxConfig"
    >
      <vxe-column type="checkbox" min-width="200" tree-node>
        <template #header="{ checked, indeterminate }">
          <span class="custom-checkbox" @click.stop="toggleAllCheckboxEvent">
            <i v-if="indeterminate" class="vxe-icon-square-minus"></i>
            <i v-else-if="checked" class="vxe-icon-square-checked"></i>
            <i v-else class="vxe-icon-checkbox-unchecked"></i>
            <span style="color: red;">全选</span>
          </span>
        </template>
        <template #checkbox="{ row, checked, indeterminate, disabled }">
          <span class="custom-checkbox" @click.stop="toggleCheckboxEvent(row, disabled)">
            <i v-if="indeterminate" :class="disabled ? 'vxe-icon-square-minus-fill' : 'vxe-icon-square-minus'"></i>
            <i v-else-if="checked" :class="disabled ? 'vxe-icon-square-checked-fill': 'vxe-icon-checkbox-checked'"></i>
            <i v-else-if="disabled" class="vxe-icon-square-fill"></i>
            <i v-else class="vxe-icon-checkbox-unchecked"></i>
            <span style="color: red;">{{ row.name }}</span>
          </span>
        </template>
      </vxe-column>
      <vxe-column field="size" title="尺寸"></vxe-column>
      <vxe-column field="type" title="类型"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const tableData: RowVO[] = [
      { id: 10001, name: '张三1', role: '开发工程师', sex: '女', age: 28, address: '上海市浦东新区' },
      { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区' },
      { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '深圳市南山区' },
      { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
      { id: 10005, name: '张三5', role: '开发工程师', sex: '男', age: 30, address: '深圳市南山区' },
      { id: 10006, name: '李四6', role: '测试工程师', sex: '女', age: 38, address: '深圳市南山区' },
      { id: 10007, name: '王五7', role: '开发工程师', sex: '女', age: 29, address: '深圳市南山区' }
    ]

    const rowConfig: VxeTablePropTypes.RowConfig<RowVO> = {
      keyField: 'id',
      isHover: true
    }

    const treeConfig: VxeTablePropTypes.TreeConfig<RowVO> = {
      transform: true,
      rowField: 'id',
      parentField: 'parentId'
    }

    const checkboxConfig: VxeTablePropTypes.CheckboxConfig<RowVO> = {
      checkMethod ({ row }) {
        return ![20045, 23671, 24566, 23666].includes(row.id)
      }
    }

    return {
      tableData,
      rowConfig,
      treeConfig,
      checkboxConfig
    }
  },
  methods: {
    toggleAllCheckboxEvent () {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        // 默认强制勾选子级
        // $table.toggleAllCheckboxRow()

        // 高级用法：如果设置 force=false，则不强制设置子级，会自动根据设置的规则来决定是否勾选
        $table.toggleAllCheckboxRow({
          force: false
        })
      }
    },
    toggleCheckboxEvent (row: RowVO, disabled: boolean) {
      if (disabled) {
        return
      }
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        // 默认强制勾选子级
        // $table.toggleCheckboxRow(row)

        // 高级用法：如果设置 force=false，则不强制设置子级，会自动根据设置的规则来决定是否勾选
        $table.toggleCheckboxRow(row, {
          force: false
        })
      }
    },
    selectRowEvent (row: RowVO, checked: boolean) {
      const $table = this.$refs.tableRef as VxeTableInstance
      if ($table) {
        // 默认强制勾选子级
        $table.setCheckboxRow(row, checked)

        // 高级用法：如果设置 force=false，则不强制设置子级，会自动根据设置的规则来决定是否勾选
        // $table.setCheckboxRow(row, {
        //   checked: checked,
        //   force: false
        // })
      }
    }
  }
})
</script>
