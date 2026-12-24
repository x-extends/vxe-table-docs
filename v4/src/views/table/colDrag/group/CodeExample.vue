<template>
  <div>
    <CodeLight path="table/colDrag/group/Demo1">
      <template #tip>
        <!--分组表头-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragGroup')">
          <div>分组表头场景下支持列拖拽，拖拽范围限定在同一分组内</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
