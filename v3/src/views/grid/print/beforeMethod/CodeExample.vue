<template>
  <div>
    <CodeLight path="grid/print/beforeMethod/Demo1">
      <template #tip>
        <!--自定义顶部和底部-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintBeforeMethod')">
          <div>可以通过 <ApiLink name="grid" prop="html" /> 或者 <ApiLink name="grid" prop="beforePrintMethod" /> 自定义内容模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
