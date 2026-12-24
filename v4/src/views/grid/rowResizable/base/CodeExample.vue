<template>
  <div>
    <CodeLight path="grid/rowResizable/base/Demo1" preview-path="/resource/docsImg/table_row_resizable_base.gif">
      <template #tip>
        <!--行高拖拽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowResizableBase')">
          <div>通过 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="resizable" /> 和 <ApiLink name="column" prop="row-resize" /> 启用行高拖拽功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
