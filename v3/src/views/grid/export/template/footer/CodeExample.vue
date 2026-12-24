<template>
  <div>
    <CodeLight path="grid/export/template/footer/Demo1">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTemplateFooter')">
          <div>通过插槽 exportFooter 自定义导出参数面板尾部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
