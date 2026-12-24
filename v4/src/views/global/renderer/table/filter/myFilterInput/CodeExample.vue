<template>
  <div>
    <CodeLight path="global/renderer/table/filter/myFilterInput/Demo1" :extra-imports="['./DemoFilterInput.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个输入筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableFilterMyFilterInput')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/filter/myFilterInput/Demo2" :extra-imports="['./DemoFilterInput.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableFilterMyFilterInputD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
