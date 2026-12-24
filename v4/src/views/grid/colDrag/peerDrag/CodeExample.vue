<template>
  <div>
    <CodeLight path="grid/colDrag/peerDrag/Demo1" preview-path="/resource/docsImg/table_col_drag_peer_drag.gif">
      <template #tip>
        <!--同层级拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragPeerDrag')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="isPeerDrag" /> 启用同层级拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
