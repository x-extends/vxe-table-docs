<template>
  <div>
    <vxe-button status="primary" @click="startRollEvent">开始</vxe-button>
    <vxe-button status="error" @click="stopRollEvent">停止</vxe-button>
    <br>
    <vxe-radio-group v-model="scrollbarConfig.y.visible">
      <vxe-radio-button checked-value="auto" content="显示滚动条"></vxe-radio-button>
      <vxe-radio-button checked-value="hidden" content="不显示滚动条"></vxe-radio-button>
    </vxe-radio-group>
    <br>
    <vxe-radio-group v-model="speedNum">
      <vxe-radio-button :checked-value="1" content="慢"></vxe-radio-button>
      <vxe-radio-button :checked-value="3" content="中"></vxe-radio-button>
      <vxe-radio-button :checked-value="6" content="快"></vxe-radio-button>
      <vxe-radio-button :checked-value="12" content="极速"></vxe-radio-button>
    </vxe-radio-group>

    <vxe-grid
      ref="gridRef"
      v-bind="gridOptions"
      @data-change="dataChangeEvent">
    </vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import type { VxeGridInstance, VxeTablePropTypes, VxeGridProps } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  nickname: string
  role: string
  sex: string
  age: number
  address: string
}

export default Vue.extend({
  data () {
    const scrollbarConfig: Omit<VxeTablePropTypes.ScrollbarConfig, 'y'> & Required<Pick<VxeTablePropTypes.ScrollbarConfig, 'y'>> = {
      y: {
        visible: 'hidden'
      }
    }

    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      height: 400,
      loading: false,
      virtualYConfig: {
        enabled: true,
        gt: 0
      },
      scrollbarConfig,
      columns: [
        { type: 'seq', width: 70 },
        { field: 'name', title: '姓名' },
        { field: 'nickname', title: '昵称' },
        { field: 'sex', title: '性别' },
        { field: 'age', title: '年龄' },
        { field: 'address', title: '地址' }
      ],
      data: []
    }

    const speedNum = 3

    const autoTime: any = null

    return {
      gridOptions,
      scrollbarConfig,
      speedNum,
      autoTime
    }
  },
  created () {
    this.loadList()
  },
  beforeDestroy () {
    this.stopRollEvent()
  },
  methods: {
    dataChangeEvent () {
      // 数据加载后启动
      this.startRollEvent()
    },
    loadList () {
      this.gridOptions.loading = true
      setTimeout(() => {
        const list: RowVO[] = []
        for (let i = 0; i < 5000; i++) {
          list.push({
            id: 100000 + i,
            name: ['张三', '李四', '王五', '赵六'][i % 4] + (i + 1),
            nickname: 'T' + i,
            role: '开发工程师',
            sex: '男',
            age: 28,
            address: '深圳市南山区' + i
          })
        }
        this.gridOptions.loading = false
        this.gridOptions.data = list
      }, 250)
    },
    handleScrollTo () {
      this.autoTime = setTimeout(() => {
        const $grid = this.$refs.gridRef as VxeGridInstance<RowVO>
        if ($grid) {
          const { scrollTop, isBottom } = $grid.getScrollData()
          $grid.scrollTo({
            top: scrollTop + this.speedNum
          })
          // 如果触底则结束滚动
          if (!isBottom) {
            this.handleScrollTo()
          }
        }
      }, 100)
    },
    startRollEvent () {
      this.stopRollEvent()
      this.handleScrollTo()
    },
    stopRollEvent () {
      // 销毁滚动
      if (this.autoTime) {
        clearTimeout(this.autoTime)
      }
    }
  }
})
</script>
