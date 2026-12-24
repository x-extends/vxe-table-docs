<template>
  <div>
    <CodeLight path="table/export/exportMethod/Demo1">
      <template #tip>
        <!--格式化单元格内容-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExportExportMethod')">
          <div>通过 <ApiLink name="column" prop="export-method" /> 可以格式化导出单元格的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
