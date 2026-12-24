<template>
  <div>
    <CodeLight path="global/renderer/table/filter/myFilterComplex/Demo1" :extra-imports="['./DemoFilterComplex.vue','./demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个多条件筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableFilterMyFilterComplex')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/filter/myFilterComplex/Demo2" :extra-imports="['./DemoFilterComplex.vue','./demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableFilterMyFilterComplexD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
