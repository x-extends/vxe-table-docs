<template>
  <div>
    <CodeLight path="table/edit/cellPlaceholder/Demo1">
      <template #tip>
        <!--空值占位符-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditCellPlaceholder')">
          <div>设置 <ApiLink name="column" prop="edit-render" />.<ApiLink name="column" prop="placeholder" /> 启用占位符，但单元格内容为空时，则显示占位符的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
