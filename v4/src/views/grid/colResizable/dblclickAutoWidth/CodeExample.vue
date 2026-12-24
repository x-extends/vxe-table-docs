<template>
  <div>
    <CodeLight path="grid/colResizable/dblclickAutoWidth/Demo1" preview-path="/resource/docsImg/table_col_resizable_dblclick_auto_width.gif">
      <template #tip>
        <!--双击自适应列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColResizableDblclickAutoWidth')">
          <div>通过 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="isDblclickAutoWidth" /> 启用双击自适应列宽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
