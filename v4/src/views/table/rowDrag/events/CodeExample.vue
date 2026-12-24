<template>
  <div>
    <CodeLight path="table/rowDrag/events/Demo1">
      <template #tip>
        <!--拖拽事件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowDragEvents')">
          <div>通过 <ApiLink name="table" prop="row-dragstart" />、<ApiLink name="table" prop="row-dragend" /> 等事件监听拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
