<template>
  <div>
    <CodeLight path="grid/export/template/top/Demo1">
      <template #tip>
        <!--自定义顶部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTemplateTop')">
          <div>通过插槽 exportTop 自定义导出参数面板顶部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
