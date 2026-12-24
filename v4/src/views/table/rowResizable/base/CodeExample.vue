<template>
  <div>
    <CodeLight path="table/rowResizable/base/Demo1" preview-path="/resource/docsImg/table_row_resizable_base.gif">
      <template #tip>
        <!--行高拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowResizableBase')">
          <div>通过 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="resizable" /> 和 <ApiLink name="column" prop="row-resize" /> 启用行高拖拽功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
