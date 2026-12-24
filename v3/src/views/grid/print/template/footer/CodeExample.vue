<template>
  <div>
    <CodeLight path="grid/print/template/footer/Demo1">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintTemplateFooter')">
          <div>通过插槽 printFooter 自定义打印参数面板尾部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
