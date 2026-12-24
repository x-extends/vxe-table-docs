<template>
  <div>
    <CodeLight path="grid/export/advanced/Demo1">
      <template #tip>
        <!--高级导出-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportAdvanced')">
          <div>必须设置参数 <ApiLink name="table" prop="export-config" /> 才能启用高级导出功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
