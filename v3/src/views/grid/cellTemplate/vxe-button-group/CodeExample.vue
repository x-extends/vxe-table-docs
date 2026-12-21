<template>
  <div>
    <CodeLight path="grid/cellTemplate/vxe-button-group/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="按钮组">
          <div>查看 <ApiLink name="button-group" redirect /> 文档 API</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/cellTemplate/vxe-button-group/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义 JSX 模板">
          <div>在列配置 <ApiLink name="column" prop="slots" /> 中使用 JSX 方式渲染自定义单元格模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
