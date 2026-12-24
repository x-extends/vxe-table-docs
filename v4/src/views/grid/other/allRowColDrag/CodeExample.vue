<template>
  <div>
    <CodeLight path="grid/other/allRowColDrag/Demo1" preview-path="/resource/docsImg/table_other_all_row_col_drag.gif">
      <template #tip>
        <!--单元格可拖拽调整宽高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridOtherAllRowColDrag')">
          <div>通过 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="isAllRowDrag" /> 和 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="isAllColumnDrag" /> 启用所有单元格允许拖拽调整宽高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
