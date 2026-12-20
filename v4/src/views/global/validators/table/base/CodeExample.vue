<template>
  <div>
    <CodeLight path="global/validators/table/base/Demo1" :extra-imports="['./demo1.table.validators.ts']">
      <template #tip>
        <vxe-tip status="primary" title="Table 使用方法">
          <div>演示在 <ApiLink name="table" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/validators/table/base/Demo2" :extra-imports="['./demo1.table.validators.ts']">
      <template #tip>
        <vxe-tip status="primary" title="Grid 使用方式">
          <div>演示 <ApiLink name="table" /> 的Grid 使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
