<template>
  <div>
    <CodeLight path="table/colDrag/trigger/Demo1" preview-path="/resource/docsImg/table_col_drag_trigger.gif">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragTrigger')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="trigger" /> 设置触发方式为单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
