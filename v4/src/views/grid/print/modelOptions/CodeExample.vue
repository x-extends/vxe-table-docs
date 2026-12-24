<template>
  <div>
    <CodeLight path="grid/print/modelOptions/Demo1">
      <template #tip>
        <!--弹窗参数-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintModelOptions')">
          <div>通过 <ApiLink name="table" prop="print-config" />.<ApiLink name="table" prop="modelOptions" /> 来设置弹窗的参数</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
