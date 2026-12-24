<template>
  <div>
    <CodeLight path="grid/export/checkMethod/Demo1">
      <template #tip>
        <!--禁止勾选列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportCheckMethod')">
          <div>通过 <ApiLink name="grid" prop="export-config" />.<ApiLink name="grid" prop="checkMethod" /> 来控制哪些列禁止勾选</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
