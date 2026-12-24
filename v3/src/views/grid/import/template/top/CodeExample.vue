<template>
  <div>
    <CodeLight path="grid/import/template/top/Demo1">
      <template #tip>
        <!--自定义顶部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportTemplateTop')">
          <div>通过插槽 importTop 自定义导入参数面板顶部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
