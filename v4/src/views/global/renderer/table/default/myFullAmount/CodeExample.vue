<template>
  <div>
    <CodeLight path="global/renderer/table/default/myFullAmount/Demo1" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现完整金额格式化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableDefaultMyFullAmount')">
          <div>一个渲染器包含表头、单元格、表尾的渲染，对于封装通用业务组件时非常有用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myFullAmount/Demo2" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultMyFullAmountD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
