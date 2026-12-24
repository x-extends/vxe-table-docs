<template>
  <div>
    <CodeLight path="grid/toolbar/print/Demo1">
      <template #tip>
        <!--打印功能-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarPrint')">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>print</code>、<code>open_print</code> 实现打印与高级打印</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridToolbarPrintD12')">
          <div>内置 code 功能：print、open_print 打印</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridToolbarPrintD13')">
          <div>如果是按需加载，打印功能需要导入 <ApiLink name="print" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
