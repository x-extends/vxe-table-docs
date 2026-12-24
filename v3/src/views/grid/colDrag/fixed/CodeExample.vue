<template>
  <div>
    <CodeLight path="grid/colDrag/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragFixed')">
          <div>冻结列场景下仍可拖拽调整列顺序，左侧固定列位置保持不变</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridColDragFixedD12')">
          <div>冻结列式不允许被拖拽的，需要先取消冻结列后再拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
