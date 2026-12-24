<template>
  <div>
    <CodeLight path="grid/print/template/bottom/Demo1">
      <template #tip>
        <!--自定义底部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintTemplateBottom')">
          <div>通过插槽 printBottom 自定义打印参数面板底部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
