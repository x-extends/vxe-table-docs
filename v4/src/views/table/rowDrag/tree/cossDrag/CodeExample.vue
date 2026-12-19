<template>
  <div>
    <CodeLight path="table/rowDrag/tree/cossDrag/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_coss_drag.gif">
      <template #tip>
        <vxe-tip status="primary" title="跨层级拖拽">
          通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="isCrossDrag" /> 启用跨层级拖拽
        </vxe-tip>
        <vxe-tip status="error" title="跨层级拖拽注意事项">
          树拖拽功能仅支持 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="transform" /> 模式
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
