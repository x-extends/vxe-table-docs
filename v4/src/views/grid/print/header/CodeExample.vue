<template>
  <div>
    <CodeLight path="grid/print/header/Demo1">
      <template #tip>
        <!--自定义页眉/标题-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintHeader')">
          <div>通过自定义页眉模板设置打印页眉及标题</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
