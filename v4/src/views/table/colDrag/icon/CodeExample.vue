<template>
  <div>
    <CodeLight path="table/colDrag/icon/Demo1">
      <template #tip>
        <!--自定义图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableColDragIcon')">
          <div>通过 <ApiLink name="table" prop="column-drag-config" />.<ApiLink name="table" prop="icon" />设置自定义图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
