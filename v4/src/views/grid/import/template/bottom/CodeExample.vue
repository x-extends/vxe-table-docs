<template>
  <div>
    <CodeLight path="grid/import/template/bottom/Demo1">
      <template #tip>
        <!--自定义底部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportTemplateBottom')">
          <div>通过插槽 importBottom 自定义导入参数面板底部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
