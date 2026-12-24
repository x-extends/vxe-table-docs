<template>
  <div>
    <CodeLight path="table/rowDrag/trigger/Demo1">
      <template #tip>
        <!--触发方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowDragTrigger')">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="trigger" /> 设置触发方式为单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/rowDrag/trigger/Demo2">
      <template #tip>
        <!--拖拽整行-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableRowDragTriggerD21')">
          <div>通过 <ApiLink name="table" prop="row-drag-config" />.<ApiLink name="table" prop="trigger" />='row' 设置触发方式为整行拖拽</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
