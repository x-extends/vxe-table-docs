<template>
  <div>
    <CodeLight path="table/print/base/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="打印表格">
          <div>通过调用 <ApiLink name="table" prop="print" /> 方法打印当前表格内容</div>
        </vxe-tip>
      </template>
      <vxe-tip status="error" title="按需加载组件">
        <div>如果是按需加载，打印功能需要导入 <ApiLink name="print" redirect /> 组件</div>
      </vxe-tip>
    </CodeLight>
  </div>
</template>
