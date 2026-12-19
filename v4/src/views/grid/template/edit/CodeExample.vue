<template>
  <div>
    <CodeLight path="grid/template/edit/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义编辑模板">
          <div>可编辑模板，使用插槽 <ApiLink name="column" prop="edit" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/edit/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义编辑模板">
          <div>使用 JSX <ApiLink name="column" prop="edit" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
