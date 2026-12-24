<template>
  <div>
    <CodeLight path="grid/import/advanced/Demo1">
      <template #tip>
        <!--高级导入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportAdvanced')">
          <div>必须设置参数 <ApiLink name="grid" prop="import-config" /> 才能启用高级导入功能</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridImportAdvancedD12')">
          <div>需要注意导入是不支持分组列头和表尾数据的</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
