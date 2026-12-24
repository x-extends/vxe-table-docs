<template>
  <div>
    <CodeLight path="grid/colDrag/toChildDrag/Demo1" preview-path="/resource/docsImg/table_col_to_child_drag_sort.gif">
      <template #tip>
        <!--拖拽成子级-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragToChildDrag')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="isToChildDrag" /> 启用便捷拖拽成子节点，拖拽的同时按住 Ctrl 键可以自动拖放到该节点的子级</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridColDragToChildDragD12')">
          <div>启用后可以在不同表头直接任意拖拽，需要注意所有列必须有 <ApiLink name="column" prop="field" /> 属性</div>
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
  </div>
</template>
