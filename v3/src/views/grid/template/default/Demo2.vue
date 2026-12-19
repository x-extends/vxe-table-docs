<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="tsx">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import type { VxeGridProps } from 'vxe-table'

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

const formatSex = (row: RowVO) => {
  return row.sex === '1' ? '男' : '女'
}

const openDetail = (row: RowVO) => {
  VxeUI.modal.message({
    status: 'success',
    content: `点击了${row.name}`
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      showOverflow: true,
      columns: [
        { type: 'seq', width: 70 },
        {
          field: 'imgUrl',
          title: '图片',
          slots: {
            default ({ row }) {
              return <vxe-image src={row.imgUrl} width="36" height="30"></vxe-image>
            }
          }
        },
        {
          field: 'name',
          title: '姓名',
          slots: {
            default ({ row }) {
              return <vxe-button mode="text" onClick={ () => openDetail(row) }>点击{ row.name }</vxe-button>
            }
          }
        },
        {
          title: '分组1',
          children: [
            {
              field: 'sex',
              title: '性别',
              slots: {
                default: ({ row }) => {
                  return <span>{ formatSex(row) }</span>
                }
              }
            },
            { field: 'num', title: '数量' },
            { field: 'age', title: '年龄' }
          ]
        },
        {
          field: 'address',
          title: '地址',
          width: 200,
          slots: {
            default ({ row }) {
              return <div>
                <vxe-image src="https://vxeui.com/resource/img/546.gif" width="36" height="30"></vxe-image>
                <span>{ row.address }</span>
                <vxe-image src="https://n.sinaimg.cn/sinacn17/w120h120/20180314/89fc-fyscsmv5911424.gif" width="36" height="30"></vxe-image>
              </div>
            }
          }
        }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '0', age: 28, num: 234, imgUrl: 'https://vxeui.com/resource/img/fj577.jpg', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '1', age: 22, num: 34, imgUrl: 'https://vxeui.com/resource/img/fj581.jpeg', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '0', age: 32, num: 12, imgUrl: 'https://vxeui.com/resource/img/fj581.jpeg', address: '上海市浦东新区' }
      ]
    }
    return {
      gridOptions
    }
  }
})
</script>
