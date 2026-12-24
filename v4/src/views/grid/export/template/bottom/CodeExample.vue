<template>
  <div>
    <CodeLight path="grid/export/template/bottom/Demo1">
      <template #tip>
        <!--自定义底部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTemplateBottom')">
          <div>通过插槽 exportBottom 自定义导出参数面板底部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
