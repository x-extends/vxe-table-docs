<template>
  <div>
    <CodeLight path="grid/import/template/default/Demo1">
      <template #tip>
        <!--自定义默认模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportTemplateDefault')">
          <div>通过插槽 importDefault 自定义导入参数面板默认区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
