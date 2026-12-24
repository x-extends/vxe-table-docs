<template>
  <div>
    <CodeLight path="table/colDrag/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragFixed')">
          <div>冻结列场景下仍可拖拽调整列顺序，左侧固定列位置保持不变</div>
        </vxe-tip>
        <!--被拖拽-->
        <vxe-tip status="error" :title="$t('app.compTips.tableColDragFixedD12')">
          <div>冻结列式不允许被拖拽的，需要先取消冻结列后再拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
