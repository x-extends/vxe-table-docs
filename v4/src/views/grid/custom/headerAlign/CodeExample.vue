<template>
  <div>
    <CodeLight path="grid/custom/headerAlign/Demo1">
      <template #tip>
        <!--允许调整表头对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomHeaderAlign')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="allowHeaderAlign" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
