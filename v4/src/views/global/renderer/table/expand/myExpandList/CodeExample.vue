<template>
  <div>
    <CodeLight path="global/renderer/table/expand/myExpandList/Demo1" :extra-imports="['./DemoExpandList.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个展开列表-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableExpandMyExpandList')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/expand/myExpandList/Demo2" :extra-imports="['./DemoExpandList.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableExpandMyExpandListD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
