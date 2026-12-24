<template>
  <div>
    <CodeLight path="table/checkbox/highlight/Demo1">
      <template #tip>
        <!--高亮选择行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableCheckboxHighlight')">
          <div>通过 <ApiLink name="table" prop="checkbox-config" />.<ApiLink name="table" prop="highlight" /> 设置高亮选中行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
