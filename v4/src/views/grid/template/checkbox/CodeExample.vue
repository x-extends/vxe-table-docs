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
          <div>放弃自带功能，自定义实现</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
