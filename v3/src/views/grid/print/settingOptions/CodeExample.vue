<template>
  <div>
    <CodeLight path="grid/print/settingOptions/Demo1">
      <template #tip>
        <!--功能设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintSettingOptions')">
          <div>通过 <ApiLink name="table" prop="print-config" />.<ApiLink name="table" prop="settingOptions" /> 自定义设置功能是否启用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
