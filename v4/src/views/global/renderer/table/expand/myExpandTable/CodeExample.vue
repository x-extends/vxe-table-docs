<template>
  <div>
    <CodeLight path="global/renderer/table/expand/myExpandTable/Demo1" :extra-imports="['./DemoExpandTable.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="实现一个展开表格">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/expand/myExpandTable/Demo2" :extra-imports="['./DemoExpandTable.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="Grid 使用">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
