<template>
  <div>
    <p>
      <vxe-button @click="insertEvent()">新增</vxe-button>
    </p>

    <vxe-grid ref="gridRef" v-bind="gridOptions" @edit-activated="editActivatedEvent">
      <template #name_edit="{ row }">
        <vxe-input v-model="row.name" type="text"></vxe-input>
      </template>
      <template #attr3_default="{ row }">
        <span>{{ formatProjectType(row) }}</span>
      </template>
      <template #attr3_edit="{ row }">
        <vxe-select v-model="row.attr3" :options="ptypeList" transfer @change="ptypeChangeEvent(row)"></vxe-select>
      </template>
      <template #attr4_edit="{ row }">
        <vxe-select v-model="row.attr4" :options="pnameList" transfer></vxe-select>
      </template>
      <template #date12_edit="{ row }">
        <vxe-date-picker v-model="row.date12" type="date"></vxe-date-picker>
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
  nickname: string
  role: string
  sex: string
  sex2: string[]
  num1: number
  age: number
  address: string
  date12: string
  date13: string
  attr3: string
  attr4: string
}

interface PTypeVO {
  label: string
  value: string
}

interface CachePnameVO {
  ptype: string
  pnameList: PTypeVO[]
}

export default Vue.extend({
  data () {
    const cachePnameList: CachePnameVO[] = []
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      maxHeight: 400,
      columnConfig: { resizable: true },
      editConfig: { trigger: 'click', mode: 'row' },
      columns: [
        { type: 'seq', width: 60 },
        { field: 'name', title: '姓名', editRender: {}, slots: { edit: 'name_edit' } },
        { field: 'attr3', title: 'Project type', editRender: {}, slots: { default: 'attr3_default', edit: 'attr3_edit' } },
        {
          field: 'attr4',
          title: 'Project name',
          formatter: ({ cellValue, row }) => {
            const ptype = row.attr3
            const cacheItem = cachePnameList.find(item => item.ptype === ptype)
            if (cacheItem && cacheItem.pnameList) {
              const pnameItem = cacheItem.pnameList.find((item) => item.value === cellValue)
              if (pnameItem) {
                return pnameItem.label
              }
            }
            return ''
          },
          editRender: {},
          slots: { edit: 'attr4_edit' }
        },
        { field: 'date12', title: '日期', editRender: {}, slots: { edit: 'date12_edit' } }
      ],
      data: [
        { id: 10001, name: '张三1', nickname: 'T1', role: '开发工程师', sex: '0', sex2: ['0'], num1: 40, age: 28, address: '深圳市南山区', date12: '', date13: '', attr3: '', attr4: '' },
        { id: 10002, name: '李四2', nickname: 'T2', role: '设计师', sex: '1', sex2: ['0', '1'], num1: 20, age: 22, address: '广州市天河区', date12: '', date13: '2020-08-20', attr3: '', attr4: '' },
        { id: 10003, name: '王五3', nickname: 'T3', role: '测试工程师', sex: '0', sex2: ['1'], num1: 200, age: 32, address: '深圳市南山区', date12: '2020-09-10', date13: '', attr3: '2', attr4: '' },
        { id: 10004, name: '赵六4', nickname: 'T4', role: '设计师', sex: '1', sex2: ['1'], num1: 30, age: 23, address: '深圳市南山区', date12: '', date13: '2020-12-04', attr3: '', attr4: '' }
      ]
    }

    return {
      ptypeList: [
        { label: '项目1', value: '1' },
        { label: '项目2', value: '2' },
        { label: '项目3', value: '3' }
      ],
      pnameList: [] as PTypeVO[],
      cachePnameList,
      gridOptions
    }
  },
  methods: {
    formatProjectType (row: RowVO) {
      const item = this.ptypeList.find(item => item.value === row.attr3)
      return item ? item.label : row.attr3
    },
    insertEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const record = {}
        $grid.insert(record)
      }
    },
    // 更新级联选项列表
    updatePnameList (row: RowVO) {
      const ptype = row.attr3
      let pList: PTypeVO[] = []
      if (ptype) {
        const item = this.cachePnameList.find(item => item.ptype === ptype)
        if (item) {
          pList = item.pnameList
        } else {
          // 模拟后台数据
          Array.from({ length: XEUtils.random(3, 8) }).forEach((_item, index) => {
            pList.push({
              label: `${ptype}-名称${index}`,
              value: `${ptype}_${index}`
            })
          })
          this.cachePnameList.push({ ptype, pnameList: pList })
        }
      }
      this.pnameList = pList
    },
    ptypeChangeEvent (row: RowVO) {
      // 类型切换时更新级联的下拉数据
      row.attr4 = ''
      this.updatePnameList(row)
    },
    editActivatedEvent ({ row }: any) {
      this.updatePnameList(row)
    }
  }
})
</script>
