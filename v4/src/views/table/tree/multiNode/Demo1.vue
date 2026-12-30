<template>
  <div>
    <div>
      <vxe-button @click="expandAllEvent">展开所有</vxe-button>
      <vxe-button @click="clearExpandEvent">关闭所有</vxe-button>
    </div>

    <vxe-table
      ref="tableRef"
      border
      show-overflow
      :height="800"
      :column-config="columnConfig"
      :tree-config="treeConfig"
      :checkbox-config="checkboxConfig"
      :virtual-y-config="virtualYConfig"
      :data="tableData"
    >
      <vxe-column type="checkbox" title="姓名" min-width="500" tree-node></vxe-column>
      <vxe-column field="id" title="ID"></vxe-column>
      <vxe-column field="size" title="尺寸"></vxe-column>
      <vxe-column field="type" title="类型"></vxe-column>
      <vxe-column field="date" title="日期"></vxe-column>
    </vxe-table>
  </div>
</template>

<script lang="ts" setup>
import { ref, reactive } from 'vue'
import type { VxeTableInstance, VxeTablePropTypes } from 'vxe-table'

interface RowVO {
  id: number
  parentId: number | null
  name: string
  type: string
  size: number
  date: string
}

const tableRef = ref<VxeTableInstance<RowVO>>()

// 模拟数据
function createDemoTreeData (maxNodes = 30000): RowVO[] {
  const ROOT_MIN = 4
  const ROOT_MAX = 5
  const MAX_DEPTH = 15 // 根为第 1 级，最深到第 15 级
  const CHILD_MIN = 1
  const CHILD_MAX = 2

  const rows: RowVO[] = []
  let id = 10000
  const types = ['css', 'scss', 'less', 'html', 'txt', 'pdf', 'js', 'xlsx']

  const randInt = (min: number, max: number) =>
    Math.floor(Math.random() * (max - min + 1)) + min

  interface NodeRef {
    id: number
    name: string
  }

  const pushRow = (parentId: number | null, depth: number, name: string) => {
    const currentId = id++
    rows.push({
      id: currentId,
      parentId,
      name,
      type: types[(currentId + depth) % types.length],
      size: randInt(0, 2048),
      date: `2024-${String(randInt(1, 12)).padStart(2, '0')}-${String(randInt(1, 28)).padStart(2, '0')}`
    })
    return currentId
  }

  let currentLevel: NodeRef[] = []
  const rootCount = randInt(ROOT_MIN, ROOT_MAX)
  for (let i = 1; i <= rootCount; i++) {
    const name = `根节点${i}`
    const currentId = pushRow(null, 1, name)
    currentLevel.push({ id: currentId, name })
  }

  for (let depth = 2; depth <= MAX_DEPTH; depth++) {
    if (currentLevel.length === 0 || rows.length >= maxNodes) break

    const nextLevel: NodeRef[] = []

    for (const parent of currentLevel) {
      if (rows.length >= maxNodes) break

      const childCount = randInt(CHILD_MIN, CHILD_MAX)
      for (let i = 1; i <= childCount; i++) {
        if (rows.length >= maxNodes) break

        const name = `${parent.name}-${i}`
        const currentId = pushRow(parent.id, depth, name)
        nextLevel.push({ id: currentId, name })
      }
    }

    if (nextLevel.length === 0 && rows.length < maxNodes) {
      const parent = currentLevel[0]
      const name = `${parent.name}-1`
      const currentId = pushRow(parent.id, depth, name)
      nextLevel.push({ id: currentId, name })
    }

    currentLevel = nextLevel
  }

  console.log(`生成 ${rows.length} 行数据`)

  return rows
}

const columnConfig = reactive<VxeTablePropTypes.ColumnConfig>({
  resizable: true
})

const treeConfig = reactive<VxeTablePropTypes.TreeConfig>({
  transform: true,
  rowField: 'id',
  parentField: 'parentId'
})

const checkboxConfig = reactive<VxeTablePropTypes.CheckboxConfig>({
  labelField: 'name'
})

const virtualYConfig = reactive<VxeTablePropTypes.VirtualYConfig>({
  enabled: true,
  gt: 0
})

const tableData = ref<RowVO[]>(createDemoTreeData())

const expandAllEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.setAllTreeExpand(true)
  }
}

const clearExpandEvent = () => {
  const $table = tableRef.value
  if ($table) {
    $table.clearTreeExpand()
  }
}
</script>
