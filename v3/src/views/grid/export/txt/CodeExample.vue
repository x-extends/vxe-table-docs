<template>
  <div>
    <CodeLight path="grid/export/txt/Demo1">
      <template #tip>
        <!--导出 TXT 格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTxt')">
          <div>通过调用导出方法选择 txt 类型导出 TXT 文件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
