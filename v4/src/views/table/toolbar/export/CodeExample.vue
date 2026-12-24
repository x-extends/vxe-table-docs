<template>
  <div>
    <CodeLight path="table/toolbar/export/Demo1">
      <template #tip>
        <!--导出功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarExport')">
          <div>通过 export 启用表格导出功能</div>
        </vxe-tip>
        <!--使用内置功能-->
        <vxe-tip status="error" :title="$t('app.compTips.tableToolbarExportD12')">
          <div>如果使用内置功能，需要先关联表格，通过调用 connect() 方法与表格进行关联，就可以开启相关的功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
