<template>
  <div>
    <CodeLight path="grid/custom/footerAlign/Demo1">
      <template #tip>
        <!--允许调整表尾对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomFooterAlign')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="allowFooterAlign" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
