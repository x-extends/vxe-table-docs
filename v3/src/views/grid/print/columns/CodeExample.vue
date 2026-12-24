<template>
  <div>
    <CodeLight path="grid/print/columns/Demo1">
      <template #tip>
        <!--指定列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintColumns')">
          <div>参数 <ApiLink name="grid" prop="print-config" />.<ApiLink name="grid" prop="columns" /> 可以指定默认勾选哪些列</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/print/columns/Demo2">
      <template #tip>
        <!--指定列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridPrintColumnsD21')">
          <div>通过 <ApiLink name="grid" prop="print-config" />.<ApiLink name="grid" prop="includeFields" /> 可以默认指定字段</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/print/columns/Demo3">
      <template #tip>
        <!--指定列-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridPrintColumnsD31')">
          <div>通过 <ApiLink name="grid" prop="print-config" />.<ApiLink name="grid" prop="excludeFields" /> 可以默认排除字段</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
