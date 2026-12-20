<template>
  <div>
    <CodeLight path="grid/export/includeFields/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="指定列">
          <div>通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="includeFields" /> 可以指定字段</div>
        </vxe-tip>
        <vxe-tip status="success" title="小提示">
          <div>默认会导出带有 <ApiLink name="column" prop="field" /> 的列，可以通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="excludeFields" /> 排除字段</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/export/includeFields/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="指定列">
          <div>如果希望不改变默认列情况下，额外再加上隐藏导出字段，可以通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="extraFields" /> 来设置额外字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
