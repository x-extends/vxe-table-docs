<template>
  <div>
    <vxe-button status="primary" @click="saveEvent">保存用户个性化数据</vxe-button>
    <vxe-button status="success" @click="restore1Event">恢复用户个性化数据1</vxe-button>
    <vxe-button status="success" @click="restore2Event">恢复用户个性化数据2</vxe-button>
    <vxe-button status="error" @click="resetEvent">重置个性化数据</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeTableDefines } from 'vxe-table'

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
    const gridOptions: VxeGridProps<RowVO> = {
      id: 'muToCustomTmpl',
      border: true,
      rowConfig: {
        keyField: 'id'
      },
      toolbarConfig: {
        custom: true
      },
      customConfig: {
        storage: true
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名', minWidth: 300 },
        { field: 'role', title: '岗位', width: 200 },
        { field: 'sex', title: '性别', width: 100 },
        { field: 'age', title: '年龄', width: 100 },
        { field: 'attr1', title: 'Attr1', width: 200 },
        { field: 'attr2', title: 'Attr2', width: 300 },
        { field: 'attr3', title: 'Attr3', width: 150 },
        { field: 'attr4', title: 'Attr4', width: 200 },
        { field: 'attr5', title: 'Attr5', width: 160 },
        { field: 'attr6', title: 'Attr6', width: 140 },
        { field: 'attr7', title: 'Attr7', width: 180 },
        { field: 'attr8', title: 'Attr8', width: 260 },
        { field: 'address', title: '地址', minWidth: 200 }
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
    saveEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        // 获取配置
        const storeData = $grid.getCustomStoreData()
        console.log(storeData)
      }
    },
    restore1Event () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const storeData: VxeTableDefines.CustomStoreData = {
          fixedData: {
            role: 'left'
          }
        }
        // 根据配置重新初始化
        $grid.setCustomStoreData(storeData)
      }
    },
    restore2Event () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const storeData: VxeTableDefines.CustomStoreData = {
          resizableData: {
            name: 300
          },
          fixedData: {
            name: 'left',
            sex: 'right'
          },
          visibleData: {
            address: false
          }
        }
        // 根据配置重新初始化
        $grid.setCustomStoreData(storeData)
      }
    },
    resetEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        $grid.resetCustom(true)
      }
    }
  }
})
</script>
