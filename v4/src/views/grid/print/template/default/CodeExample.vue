<template>
  <div>
    <CodeLight path="grid/print/template/default/Demo1">
      <template #tip>
        <!--自定义默认模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintTemplateDefault')">
          <div>通过插槽 printDefault 自定义打印参数面板默认区域</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
