<template>
  <div>
    <vxe-grid v-bind="gridOptions"></vxe-grid>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'
import { VxeUI } from 'vxe-pc-ui'
import { VxeGridProps, VxeTableDefines } from 'vxe-table'

interface RowVO {
  id: number
  name: string
  role: string
  sex: string
  age: number
  attr1: string
  attr2: string
  attr3: string
  attr4: string
  attr5: string
  attr6: string
  address: string
}

// 模拟查询接口
const findCustomSetting = (id: string) => {
  return new Promise<VxeTableDefines.CustomStoreData>(resolve => {
    setTimeout(() => {
      try {
        if (sessionStorage.getItem(id)) {
          const storeData: VxeTableDefines.CustomStoreData = JSON.parse(sessionStorage.getItem(id) || '')
          VxeUI.modal.message({
            status: 'success',
            content: '异步还原用户个性化数据成功'
          })
          resolve(storeData)
        } else {
          resolve({})
        }
      } catch (e) {
        resolve({})
      }
    }, 500)
  })
}

// 模拟保存接口
const saveCustomSetting = (id: string, storeData: VxeTableDefines.CustomStoreData) => {
  return new Promise<void>(resolve => {
    setTimeout(() => {
      console.log(storeData)
      sessionStorage.setItem(id, JSON.stringify(storeData))
      VxeUI.modal.message({
        status: 'success',
        content: '保存用户个性化数据成功'
      })
      resolve()
    }, 200)
  })
}

export default Vue.extend({
  data () {
    const gridOptions: VxeGridProps<RowVO> = {
      border: true,
      id: 'myCustomStorage2',
      rowConfig: {
        keyField: 'id'
      },
      toolbarConfig: {
        custom: true
      },
      customConfig: {
        storage: true,
        immediate: true,
        restoreStore ({ id }) {
          // 模拟后端接口，实现服务端还原
          return findCustomSetting(id)
        },
        updateStore ({ id, storeData }) {
          // 模拟后端接口，实现服务端保存
          return saveCustomSetting(id, storeData)
        }
      },
      columnConfig: {
        drag: true,
        resizable: true
      },
      columnDragConfig: {
        isPeerDrag: true,
        isCrossDrag: true,
        isToChildDrag: true
      },
      columns: [
        { field: 'seq', type: 'seq', width: 90 },
        { field: 'name', title: '姓名', minWidth: 200 },
        {
          title: '分组1',
          field: 'group1',
          children: [
            { field: 'nickname', title: '昵称', minWidth: 180 },
            { field: 'role', title: '岗位', minWidth: 200 },
            { field: 'age', title: '年龄', width: 150 }
          ]
        },
        {
          title: '分组3',
          field: 'group3',
          children: [
            { field: 'sex', title: '性别', width: 150 },
            { field: 'attr1', title: 'Attr1', width: 150 },
            {
              title: '分组4',
              field: 'group4',
              children: [
                { field: 'attr2', title: 'Attr2', width: 200 },
                { field: 'attr3', title: 'Attr3', width: 250 }
              ]
            }
          ]
        },
        { field: 'attr4', title: 'Attr3', width: 300 },
        { field: 'attr5', title: 'Attr5', width: 160 },
        { field: 'attr6', title: 'Attr6', width: 260 },
        { field: 'address', title: '地址', width: 180 }
      ],
      data: [
        { id: 10001, name: '张三1', role: '开发工程师', sex: '男', age: 28, attr1: '11', attr2: '12', attr3: '13', attr4: '14', attr5: '15', attr6: '16', address: '上海市浦东新区' },
        { id: 10002, name: '李四2', role: '测试工程师', sex: '女', age: 22, attr1: '21', attr2: '22', attr3: '23', attr4: '24', attr5: '25', attr6: '26', address: '广州市天河区' },
        { id: 10003, name: '王五3', role: '产品经理', sex: '男', age: 32, attr1: '31', attr2: '32', attr3: '33', attr4: '34', attr5: '35', attr6: '36', address: '上海市浦东新区' },
        { id: 10004, name: '赵六4', role: '设计师', sex: '女', age: 24, attr1: '41', attr2: '42', attr3: '43', attr4: '44', attr5: '45', attr6: '46', address: '上海市浦东新区' }
      ]
    }

    return {
      gridOptions
    }
  }
})
</script>
