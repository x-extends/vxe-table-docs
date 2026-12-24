<template>
  <div>
    <CodeLight path="table/colDrag/disabledMethod/Demo1">
      <template #tip>
        <!--禁用按钮-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragDisabledMethod')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="disabledMethod" /> 控制拖拽按钮是否禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
