<template>
  <div>
    <CodeLight path="grid/export/settingOptions/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="功能设置">
          <div>通过 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="settingOptions" /> 自定义设置功能是否启用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/export/settingOptions/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="树结构">
          <div>树结构场景下通过 <ApiLink name="table" prop="export-config" />.<ApiLink name="table" prop="settingOptions" /> 自定义导出设置项</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
