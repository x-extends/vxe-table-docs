<template>
  <div>
    <CodeLight path="grid/rowDrag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragEvents')">
          <div>通过 <ApiLink name="grid" prop="row-dragstart" />、<ApiLink name="grid" prop="row-dragend" /> 等事件监听拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
