<template>
  <div>
    鼠标进入：<vxe-switch v-model="tooltipConfig.enterable"></vxe-switch>

    默认方向：<vxe-radio-group v-model="tooltipConfig.defaultPlacement">
      <vxe-radio-button checked-value="top" content="向上"></vxe-radio-button>
      <vxe-radio-button checked-value="bottom" content="向下"></vxe-radio-button>
    </vxe-radio-group>

    最大宽：<vxe-radio-group v-model="tooltipConfig.maxWidth">
      <vxe-radio-button :checked-value="200" content="200"></vxe-radio-button>
      <vxe-radio-button :checked-value="300" content="300"></vxe-radio-button>
      <vxe-radio-button :checked-value="500" content="500"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-grid v-bind="gridOptions">
      <template #headerAge>
        <span>ffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffff</span>
      </template>
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridProps, VxeTablePropTypes } from 'vxe-table'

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
    const tooltipConfig: VxeTablePropTypes.TooltipConfig<RowVO> = {
      enterable: true,
      defaultPlacement: 'bottom',
      maxWidth: 300
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showFooter: true,
      showOverflow: true,
      showHeaderOverflow: true,
      showFooterOverflow: true,
      height: 500,
      rowConfig: {
        useKey: true,
        isHover: true
      },
      columnConfig: {
        useKey: true,
        resizable: true
      },
      headerTooltipConfig: {
        enterable: false
      },
      tooltipConfig,
      footerTooltipConfig: {
        enterable: false
      },
      columns: [
        { field: 'seq', type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'role', title: '长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题长标题' },
        { field: 'sex', title: '性别' },
        {
          title: '基本信息',
          children: [
            { field: 'age', slots: { header: 'headerAge' } },
            {
              title: '详细信息',
              children: [
                { type: 'html', field: 'address', title: '详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息详细信息', width: 160 }
              ]
            }
          ]
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, address: '广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 23, address: '上海市浦东新区' },
        { id: 10005, name: '张三5', role: '开发工程师', sex: '女', age: 30, address: '上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区上海市浦东新区' },
        { id: 10006, name: '李四6', role: '设计师', sex: '女', age: 21, address: '上海市浦东新区' },
        { id: 10007, name: '王五7', role: '测试工程师', sex: '男', age: 29, address: '上海市浦东新区' },
        { id: 10008, name: '赵六8', role: '开发工程师', sex: '男', age: 35, address: '上海市浦东新区' }
      ],
      footerData: [
        { seq: '合计', role: '长文本长文本长文本长文本长文本长文本', sex: '11111111111111111111111111111111111111111111111111111111' }
      ]
    }

    return {
      gridOptions,
      tooltipConfig
    }
  }
})
</script>
