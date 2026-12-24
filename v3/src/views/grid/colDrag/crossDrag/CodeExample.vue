<template>
  <div>
    <CodeLight path="grid/colDrag/crossDrag/Demo1" preview-path="/resource/docsImg/table_col_cross_drag_sort.gif">
      <template #tip>
        <!--跨层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragCrossDrag')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="isCrossDrag" /> 启用跨层级拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridColDragCrossDragD12')">
          <div>启用后可以在不同表头直接任意拖拽，需要注意所有列必须有 <ApiLink name="column" prop="field" /> 属性</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
