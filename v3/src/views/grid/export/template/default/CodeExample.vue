<template>
  <div>
    <CodeLight path="grid/export/template/default/Demo1">
      <template #tip>
        <!--自定义默认模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTemplateDefault')">
          <div>通过插槽 exportDefault 自定义导出参数面板默认区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
