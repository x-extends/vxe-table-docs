<template>
  <div>
    <CodeLight path="grid/custom/resizable/Demo1">
      <template #tip>
        <!--允许调整列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomResizable')">
          <div>通过 <ApiLink name="grid" prop="custom-config" />.<ApiLink name="grid" prop="allowResizable" /> 启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
