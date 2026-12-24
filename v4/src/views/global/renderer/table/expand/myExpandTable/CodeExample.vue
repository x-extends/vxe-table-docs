<template>
  <div>
    <CodeLight path="global/renderer/table/expand/myExpandTable/Demo1" :extra-imports="['./DemoExpandTable.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个展开表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableExpandMyExpandTable')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/expand/myExpandTable/Demo2" :extra-imports="['./DemoExpandTable.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableExpandMyExpandTableD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
