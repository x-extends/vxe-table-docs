<template>
  <div>
    <CodeLight path="global/renderer/table/default/myFooterAmount/Demo1" :extraImports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="实现表尾金额格式化">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myFooterAmount/Demo2" :extraImports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="Grid 使用">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
