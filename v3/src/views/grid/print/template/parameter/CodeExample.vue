<template>
  <div>
    <CodeLight path="grid/print/template/parameter/Demo1">
      <template #tip>
        <!--自定义参数设置模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintTemplateParameter')">
          <div>通过插槽 printParameter 自定义打印参数设置面板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
