<template>
  <div>
    <CodeLight path="grid/import/remote/Demo1">
      <template #tip>
        <!--服务端导入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportRemote')">
          <div>通过设置 export-config.remote 和 export-config.exportMethod 使用服务端导出，在 exportMethod 方法里面去实现导出逻辑。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
