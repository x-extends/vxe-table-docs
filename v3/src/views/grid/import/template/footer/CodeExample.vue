<template>
  <div>
    <CodeLight path="grid/import/template/footer/Demo1">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridImportTemplateFooter')">
          <div>通过插槽 importFooter 自定义导入参数面板尾部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
