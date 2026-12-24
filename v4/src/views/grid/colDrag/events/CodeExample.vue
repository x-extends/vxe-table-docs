<template>
  <div>
    <CodeLight path="grid/colDrag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragEvents')">
          <div>通过 <ApiLink name="grid" prop="column-dragstart" />、<ApiLink name="grid" prop="column-dragend" /> 等事件监听拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
