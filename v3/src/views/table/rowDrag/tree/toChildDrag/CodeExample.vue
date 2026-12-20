<template>
  <div>
    <CodeLight path="table/rowDrag/tree/toChildDrag/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_to_child_drag.gif">
      <template #tip>
        <vxe-tip status="primary" title="拖拽转成子节点">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="isToChildDrag" /> 启用便捷拖拽成子节点，拖拽的同时按住 Ctrl 键可以自动拖放到该节点的子级</div>
        </vxe-tip>
        <vxe-tip status="error" title="拖拽成子级注意事项">
          <div>树拖拽功能仅支持 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="transform" /> 模式</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | MouseLeft | 移动到指定行的上面或者下面 |
            | MouseLeft + Ctrl | 拖拽节点转成目标节点的子级 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>

    <CodeLight path="table/rowDrag/tree/toChildDrag/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="在拖拽到子级时自动展开父级">
          <div>通过  <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="isAutoExpandToChild" /> 设置在拖拽到子级时自动展开父级</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
