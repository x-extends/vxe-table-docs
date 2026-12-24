<template>
  <div>
    <CodeLight path="global/renderer/table/edit/myEditAmount/Demo1" :extra-imports="['./DemoEditAmount.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个金额输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableEditMyEditAmount')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/edit/myEditAmount/Demo2" :extra-imports="['./DemoEditAmount.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableEditMyEditAmountD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
