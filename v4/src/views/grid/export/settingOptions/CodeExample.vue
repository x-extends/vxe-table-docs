<template>
  <div>
    <CodeLight path="grid/export/settingOptions/Demo1">
      <template #tip>
        <!--功能设置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportSettingOptions')">
          <div>通过 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="settingOptions" /> 自定义设置功能是否启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/export/settingOptions/Demo2">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridExportSettingOptionsD21')">
          <div>树结构场景下通过 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="settingOptions" /> 自定义导出设置项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
