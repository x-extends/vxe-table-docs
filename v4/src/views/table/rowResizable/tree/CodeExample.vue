<template>
  <div>
    <CodeLight path="table/rowResizable/tree/Demo1">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowResizableTree')">
          <div>树结构表格中支持拖拽调整行高，通过 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="resizable" /> 和 <ApiLink name="column" prop="row-resize" /> 启用行高拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
