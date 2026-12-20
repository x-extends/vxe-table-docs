<template>
  <div>
    <CodeLight path="grid/export/excludeFields/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="排除列">
          <div>通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="excludeFields" /> 排除字段</div>
        </vxe-tip>
        <vxe-tip status="success" title="小提示">
          <div>默认会导出带有 <ApiLink name="column" prop="field" /> 的列，可以通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="excludeFields" /> 排除字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
