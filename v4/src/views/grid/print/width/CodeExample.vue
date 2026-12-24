<template>
  <div>
    <CodeLight path="grid/print/width/Demo1">
      <template #tip>
        <!--列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintWidth')">
          <div>通过 <ApiLink name="grid" prop="print-config" />.<ApiLink name="grid" prop="widthMode" /> 来设置列宽渲染模式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
