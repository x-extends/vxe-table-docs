<template>
  <div>
    <CodeLight path="grid/proxy/toolbarRemoteExport/Demo1">
      <template #tip>
        <!--工具栏 - 服务端导出-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridProxyToolbarRemoteExport')">
          <div>通过设置 export-config.remote 和 export-config.exportMethod 来自定义导出，当使用自定义导出时，组件将不会做任何操作，完成由自己控制。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
