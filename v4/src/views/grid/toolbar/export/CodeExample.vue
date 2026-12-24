<template>
  <div>
    <CodeLight path="grid/toolbar/export/Demo1">
      <template #tip>
        <!--导出数据-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarExport')">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>export</code>、<code>open_export</code> 实现导出与高级导出</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridToolbarExportD12')">
          <div>内置 code 功能：export、open_export 导出</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
