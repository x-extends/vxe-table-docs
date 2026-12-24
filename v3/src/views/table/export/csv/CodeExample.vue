<template>
  <div>
    <CodeLight path="table/export/csv/Demo1">
      <template #tip>
        <!--导出 CSV 格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExportCsv')">
          <div>导出时单元格类型默认是自动转换的，如果是需要字符串类型，可以通过 column.<ApiLink name="column" prop="cell-type" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
