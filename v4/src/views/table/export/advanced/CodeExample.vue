<template>
  <div>
    <CodeLight path="table/export/advanced/Demo1">
      <template #tip>
        <!--高级导出-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExportAdvanced')">
          <div>必须设置参数 export-config 才能启用高级导出功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
