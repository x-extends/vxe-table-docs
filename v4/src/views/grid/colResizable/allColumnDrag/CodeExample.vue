<template>
  <div>
    <CodeLight path="grid/colResizable/allColumnDrag/Demo1">
      <template #tip>
        <!--所有单元格可拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColResizableAllColumnDrag')">
          <div>通过 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="isAllColumnDrag" /> 启用所有单元格允许拖拽调整列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
