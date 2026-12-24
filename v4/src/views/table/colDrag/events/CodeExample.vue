<template>
  <div>
    <CodeLight path="table/colDrag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragEvents')">
          <div>通过 <ApiLink name="table" prop="column-dragstart" />、<ApiLink name="table" prop="column-dragend" /> 等事件监听拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
