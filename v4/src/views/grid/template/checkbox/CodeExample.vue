<template>
  <div>
    <CodeLight path="grid/template/checkbox/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="自定义复选框模板">
          <div>复选框模板，使用插槽 <ApiLink name="column" prop="checkbox" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/checkbox/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="自定义复选框模板">
          <div>使用 JSX <ApiLink name="column" prop="checkbox" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/checkbox/Demo3">
      <template #tip>
        <vxe-tip status="primary" title="自定义复选框模板">
          <div>放弃内置复选框功能，通过插槽自行实现勾选逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
