<template>
  <div>
    <CodeLight path="grid/colDrag/trigger/Demo1" preview-path="/resource/docsImg/table_col_drag_trigger.gif">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridColDragTrigger')">
          <div>通过 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="trigger" /> 设置触发方式为单元格，还可以配合 <ApiLink name="grid" prop="column-drag-config" />.<ApiLink name="grid" prop="showIcon" /> 隐藏图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
