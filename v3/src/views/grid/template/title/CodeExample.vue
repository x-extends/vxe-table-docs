<template>
  <div>
    <CodeLight path="grid/template/title/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义标题模板">
          <div>表头标题模板，使用插槽 <ApiLink name="column" prop="title" /> 来自定义模板</div>
        </vxe-tip>
        <vxe-tip status="success" title="补充说明">
          <div>标题插槽用于自定义标题，与内置列头功能共存</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/title/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义 JSX 模板">
          <div>使用 JSX <ApiLink name="column" prop="title" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
