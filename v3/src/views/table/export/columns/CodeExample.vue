<template>
  <div>
    <CodeLight path="table/export/columns/Demo1">
      <template #tip>
        <!--指定默认列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExportColumns')">
          <div>参数 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="columns" /> 可以指定默认勾选哪些列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/export/columns/Demo2">
      <template #tip>
        <!--默认指定字段-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableExportColumnsD21')">
          <div>通过 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="includeFields" /> 可以默认指定字段</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/export/columns/Demo3">
      <template #tip>
        <!--指定默认列-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableExportColumnsD31')">
          <div>通过 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="excludeFields" /> 可以默认排除字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
