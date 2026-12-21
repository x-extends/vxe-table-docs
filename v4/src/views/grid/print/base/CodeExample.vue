<template>
  <div>
    <CodeLight path="grid/print/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="打印当前表格内容">
          <div>通过调用 <ApiLink name="grid" prop="print" /> 方法打印当前表格内容</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/print/base/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="打印长列表">
          <div>通过调用 <ApiLink name="grid" prop="print" /> 方法打印包含大量数据的长列表</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
