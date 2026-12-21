<template>
  <div>
    <CodeLight path="grid/toolbar/print/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="打印">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>print</code>、<code>open_print</code> 实现打印与高级打印</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>内置 code 功能：print、open_print 打印</div>
        </vxe-tip>
        <vxe-tip status="error" title="注意事项">
          <div>如果是按需加载，打印功能需要导入 <ApiLink name="print" redirect /> 组件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
