<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/peerDrag/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_peer_drag.gif">
      <template #tip>
        <!--同层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTreePeerDrag')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="isPeerDrag" /> 启用同层级拖拽</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridRowDragTreePeerDragD12')">
          <div>树拖拽功能仅支持 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
