<template>
  <div>
    <CodeLight path="grid/rowResizable/allRowDrag/Demo1">
      <template #tip>
        <!--所有单元格可拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowResizableAllRowDrag')">
          <div>通过 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="isAllRowDrag" /> 启用所有单元格允许拖拽调整行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
