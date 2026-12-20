<template>
  <div>
    <CodeLight path="global/renderer/table/default/myFullAmount/Demo1" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="实现完整金额格式化">
          <div>一个渲染器包含表头、单元格、表尾的渲染，对于封装通用业务组件时非常有用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myFullAmount/Demo2" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="Grid 使用">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
