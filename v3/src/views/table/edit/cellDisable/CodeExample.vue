<template>
  <div>
    <CodeLight path="table/edit/cellDisable/Demo1">
      <template #tip>
        <!--禁用单元格编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableEditCellDisable')">
          <div>通过 <ApiLink name="table" prop="edit-config" />.<ApiLink name="table" prop="beforeEditMethod" /> 方法来判断单元格是否禁用，禁用后不可编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/edit/cellDisable/Demo2">
      <template #tip>
        <!--disabled 方式禁用-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableEditCellDisableD21')">
          <div>通过 disabled 方式禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
