<template>
  <div>
    <CodeLight path="grid/print/template/top/Demo1">
      <template #tip>
        <!--自定义顶部模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintTemplateTop')">
          <div>通过插槽 printTop 自定义打印参数面板顶部区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
