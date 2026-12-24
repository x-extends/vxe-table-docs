<template>
  <div>
    <CodeLight path="grid/checkbox/highlight/Demo1">
      <template #tip>
        <!--高亮选择行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCheckboxHighlight')">
          <div>通过 <ApiLink name="grid" prop="checkbox-config" />.<ApiLink name="grid" prop="highlight" /> 设置高亮选中行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
