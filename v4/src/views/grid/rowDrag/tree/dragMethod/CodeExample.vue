<template>
  <div>
    <CodeLight path="grid/rowDrag/tree/dragMethod/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_drag_method.gif">
      <template #tip>
        <!--拖拽二次确认-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragTreeDragMethod')">
          <div>通过 <ApiLink name="grid" prop="row-drag-config" />.<ApiLink name="grid" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
