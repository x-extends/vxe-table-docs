<template>
  <div>
    <CodeLight path="table/export/txt/Demo1">
      <template #tip>
        <!--导出 TXT 格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExportTxt')">
          <div>将表格数据导出为 Txt 文件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
