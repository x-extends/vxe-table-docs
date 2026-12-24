<template>
  <div>
    <CodeLight path="grid/edit/cellDisable/Demo1">
      <template #tip>
        <!--禁用单元格编辑-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridEditCellDisable')">
          <div>通过 <ApiLink name="grid" prop="edit-config" />.<ApiLink name="grid" prop="beforeEditMethod" /> 方法来判断单元格是否禁用，禁用后不可编辑</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/edit/cellDisable/Demo2">
      <template #tip>
        <!--禁用单元格编辑-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridEditCellDisableD21')">
          <div>通过 disabled 方式禁用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
