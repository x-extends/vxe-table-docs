<template>
  <div>
    <CodeLight path="grid/editRender/vxe-number-input/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="数值输入框">
          <div>查看 <ApiLink name="number-input" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/editRender/vxe-number-input/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示中文金额">
          <div>通过 <code>props.type</code>='amount' 及中文金额格式化，在单元格中显示中文大写金额</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
