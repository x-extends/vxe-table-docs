<template>
  <div>
    <CodeLight path="table/rowDrag/tree/dragMethod/Demo1" preview-path="/resource/docsImg/table_row_drag_tree_drag_method.gif">
      <template #tip>
        <!--拖拽二次确认-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowDragTreeDragMethod')">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="dragEndMethod" /> 可以自定义处理拖拽结束时的拖动</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
