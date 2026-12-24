<template>
  <div>
    <CodeLight path="grid/proxy/toolbarExport/Demo1">
      <template #tip>
        <!--工具栏 - 全量数据导出-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyToolbarExport')">
          <div>当选择导出全量数据时，导出按钮会在点击后自动调用 ajax.queryAll 并将数据进行导出。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
