<template>
  <div>
    <CodeLight path="grid/export/excludeFields/Demo1">
      <template #tip>
        <!--排除列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportExcludeFields')">
          <div>通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="excludeFields" /> 排除字段</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="success" :title="$t('app.compTips.gridExportExcludeFieldsD12')">
          <div>默认会导出带有 <ApiLink name="column" prop="field" /> 的列，可以通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="excludeFields" /> 排除字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
