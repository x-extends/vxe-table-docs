<template>
  <div>
    <CodeLight path="table/rowResizable/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowResizableFixed')">
          <div>冻结列场景下仍可拖拽调整行高，通过 <ApiLink name="table" prop="row-config" />.<ApiLink name="table" prop="resizable" /> 和 <ApiLink name="column" prop="row-resize" /> 启用行高拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
