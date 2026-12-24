<template>
  <div>
    <CodeLight path="grid/print/advanced/Demo1">
      <template #tip>
        <!--高级打印-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintAdvanced')">
          <div>必须设置参数 <ApiLink name="grid" prop="print-config" /> 才能启用高级打印功能</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
