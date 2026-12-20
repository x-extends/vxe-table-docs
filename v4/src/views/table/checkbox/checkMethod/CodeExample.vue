<template>
  <div>
    <CodeLight path="table/checkbox/checkMethod/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="用户手动勾选">
          <div>通过 <ApiLink name="table" prop="checkMethod" /> 方法控制 checkbox 是否允许用户手动勾选，如果被禁用，可以调用 <ApiLink name="table" prop="setCheckboxRow" /> 方法手动设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
