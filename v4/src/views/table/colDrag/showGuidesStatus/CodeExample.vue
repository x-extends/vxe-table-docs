<template>
  <div>
    <CodeLight path="table/colDrag/showGuidesStatus/Demo1">
      <template #tip>
        <!--拖拽辅助样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragShowGuidesStatus')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="showGuidesStatus" /> 关闭拖拽辅助样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
