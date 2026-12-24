<template>
  <div>
    <CodeLight path="grid/rowDrag/manual/Demo1" preview-path="/resource/docsImg/table_row_drag_manual.gif">
      <template #tip>
        <!--手动移动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowDragManual')">
          <div>通过调用 <ApiLink name="grid" prop="moveRowTo" /> 方法来手动移动行的顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
