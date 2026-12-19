<template>
  <div>
    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #toolbarButtons>
        <vxe-button status="primary" @click="validEvent">校验</vxe-button>
      </template>

      <template #num_valid="{ content }">
        <span style="color: blue;">
          <vxe-icon name="warning-circle-fill"></vxe-icon>
          <span>错误：{{ content }}</span>
        </span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeGridInstance } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  num: number | null
  address: string
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      editConfig: {
        mode: 'cell',
        trigger: 'click'
      },
      editRules: {
        sex: [
          { required: true, message: '必须填写' }
        ],
        num: [
          { required: true, message: '必须填写' }
        ]
      },
      toolbarConfig: {
        slots: {
          buttons: 'toolbarButtons'
        }
      },
      columns: [
        { type: 'checkbox', width: 60 },
        { field: 'name', title: '姓名' },
        { field: 'sex', title: '性别', editRender: { name: 'input' } },
        { field: 'num', title: '数量', editRender: { name: 'input' }, slots: { valid: 'num_valid' } },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: null, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '', age: 32, num: 0, address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  },
  methods: {
    validEvent  () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.validate(true)
      }
    }
  }
})
</script>
