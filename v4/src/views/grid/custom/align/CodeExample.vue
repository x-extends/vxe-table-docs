<template>
  <div>
    <CodeLight path="grid/custom/align/Demo1">
      <template #tip>
        <!--允许调整对齐方式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomAlign')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="allowAlign" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
