<template>
  <div>
    <CodeLight path="grid/import/csv/Demo1">
      <template #tip>
        <!--导入 CSV 格式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportCsv')">
          <div>通过调用导入方法导入 CSV 文件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
