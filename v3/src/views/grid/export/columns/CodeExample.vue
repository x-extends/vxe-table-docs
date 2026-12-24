<template>
  <div>
    <CodeLight path="grid/export/columns/Demo1">
      <template #tip>
        <!--自定义列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportColumns')">
          <div>参数 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="columns" /> 可以指定哪些列或自定义列顺序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/export/columns/Demo2">
      <template #tip>
        <!--默认指定字段-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExportColumnsD21')">
          <div>通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="includeFields" /> 可以默认指定字段</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/export/columns/Demo3">
      <template #tip>
        <!--指定默认列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExportColumnsD31')">
          <div>通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="excludeFields" /> 可以默认排除字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
