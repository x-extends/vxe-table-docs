<template>
  <div>
    <CodeLight path="grid/print/base/Demo1">
      <template #tip>
        <!--打印表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridPrintBase')">
          <div>通过调用 <ApiLink name="grid" prop="print" /> 方法打印当前表格内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/print/base/Demo2">
      <template #tip>
        <!--打印长列表-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridPrintBaseD21')">
          <div>通过调用 <ApiLink name="grid" prop="print" /> 方法打印包含大量数据的长列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
