<template>
  <div>
    <vxe-button status="primary" @click="insertEvent">新增</vxe-button>

    <vxe-grid ref="gridRef" v-bind="gridOptions">
      <template #action="{ row }">
        <vxe-button mode="text" status="error" @click="removeRow(row)">删除</vxe-button>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeGridInstance, VxeGridProps, VxeColumnPropTypes } from 'vxe-table'
import { VxeUI, VxeInputProps } from 'vxe-pc-ui'

interface RowVO {
  id: number
  name: string
  role: string
  age: number
  rate: number
  num: number
  address: string
}

const meanNum = (list: RowVO[], field: string) => {
  let count = 0
  list.forEach(item => {
    count += Number(item[field])
  })
  return (count / list.length).toFixed(2)
}

const sumNum = (list: RowVO[], field: string) => {
  let count = 0
  list.forEach(item => {
    count += Number(item[field])
  })
  return count.toFixed(2)
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      showFooter: true,
      keepSource: true,
      height: 400,
      rowConfig: {
        keyField: 'id'
      },
      editConfig: {
        trigger: 'click',
        mode: 'row',
        showStatus: true
      },
      columns: [],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', age: 10, num: 28, rate: 5, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', age: 34, num: 22, rate: 4, address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', age: 56, num: 32, rate: 3, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', age: 45, num: 24, rate: 1, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '产品经理', age: 56, num: 32, rate: 4, address: '上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', age: 45, num: 24, rate: 1, address: '上海市浦东新区' }
      ],
      footerData: []
    }

    const meanObj = {
      seq: '平均',
      name: '-',
      age: '',
      rate: '',
      num: ''
    }

    const sumNObj = {
      seq: '和值',
      name: '-',
      age: '',
      rate: '',
      num: ''
    }

    return {
      gridOptions,
      meanObj,
      sumNObj
    }
  },
  created () {
    const ageEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeNumberInput',
      props: {
        type: 'integer',
        min: 1,
        max: 120
      },
      events: {
        change: this.updateFootEvent
      }
    }

    const numEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeNumberInput',
      events: {
        change: this.updateFootEvent
      }
    }

    const rateEditRender: VxeColumnPropTypes.EditRender<RowVO, VxeInputProps> = {
      name: 'VxeNumberInput',
      events: {
        change: this.updateFootEvent
      }
    }

    this.gridOptions.columns = [
      { field: 'seq', type: 'seq', width: 60 },
      {
        title: '统计信息',
        children: [
          { field: 'name', title: '姓名', sortable: true, editRender: { name: 'VxeInput' } },
          { field: 'age', title: '年龄', editRender: ageEditRender },
          { field: 'num', title: '数量', editRender: numEditRender },
          { field: 'rate', title: '费率', editRender: rateEditRender }
        ]
      },
      { title: '操作', width: 100, slots: { default: 'action' } }
    ]
    this.gridOptions.footerData = [
      this.meanObj,
      this.sumNObj
    ]

    this.updateFootCount(this.gridOptions.data)
  },
  methods: {
    async insertEvent () {
      const record = {
        name: 'New name'
      }
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const { row: newRow } = await $grid.insert(record)
        $grid.setEditCell(newRow, 'age')
      }
    },
    async removeRow (row: RowVO) {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const type = await VxeUI.modal.confirm('您确定要删除该数据?')
        if (type === 'confirm') {
          await $grid.remove(row)
          this.updateFootEvent()
        }
      }
    },
    updateFootCount (list: RowVO[] = []) {
      this.meanObj.age = meanNum(list, 'age')
      this.meanObj.num = meanNum(list, 'num')
      this.meanObj.rate = meanNum(list, 'rate')

      this.sumNObj.age = sumNum(list, 'age')
      this.sumNObj.num = sumNum(list, 'num')
      this.sumNObj.rate = sumNum(list, 'rate')
    },
    // 在值发生改变时更新表尾合计
    updateFootEvent () {
      const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
      if ($grid) {
        const fullData = $grid.getFullData()
        this.updateFootCount(fullData)
      }
    }
  }
})
</script>
