<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/cossDrag/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_coss_drag.gif">
      <template #tip>
        <!--跨层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTreeCossDrag')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isCrossDrag" /> 启用跨层级拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridRowDragTreeCossDragD12')">
          <div>树拖拽功能仅支持 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
