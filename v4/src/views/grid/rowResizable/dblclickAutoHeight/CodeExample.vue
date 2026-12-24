<template>
  <div>
    <CodeLight path="grid/rowResizable/dblclickAutoHeight/Demo1" preview-path="/resource/docsImg/table_row_resizable_dblclick_auto_height.gif">
      <template #tip>
        <!--双击自适应行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowResizableDblclickAutoHeight')">
          <div>通过 <ApiLink name="grid" prop="resizable-config" />.<ApiLink name="grid" prop="isDblclickAutoHeight" /> 启用双击自适应行高</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
