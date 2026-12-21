<template>
  <div>
    <CodeLight path="grid/toolbar/import/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="导入数据">
          <div>通过 <ApiLink name="grid" prop="toolbar-config" /> 配置工具栏按钮，使用内置 code <code>import</code>、<code>open_import</code> 实现导入与高级导入</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>内置 code 功能：import、open_import 打印</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
