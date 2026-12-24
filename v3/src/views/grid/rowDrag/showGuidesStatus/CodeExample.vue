<template>
  <div>
    <CodeLight path="grid/rowDrag/showGuidesStatus/Demo1">
      <template #tip>
        <!--拖拽辅助样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragShowGuidesStatus')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="showGuidesStatus" /> 关闭拖拽辅助样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
