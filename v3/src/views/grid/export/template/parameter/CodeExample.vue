<template>
  <div>
    <CodeLight path="grid/export/template/parameter/Demo1">
      <template #tip>
        <!--自定义参数设置模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridExportTemplateParameter')">
          <div>通过插槽 exportParameter 自定义导出参数设置面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
