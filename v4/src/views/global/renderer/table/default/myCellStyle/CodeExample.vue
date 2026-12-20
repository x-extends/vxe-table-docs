<template>
  <div>
    <CodeLight path="global/renderer/table/default/myCellStyle/Demo1" :extra-imports="['./DemoCellStyle.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="同时使用 formatter">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myCellStyle/Demo2" :extra-imports="['./DemoCellStyle.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="Grid 使用">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
