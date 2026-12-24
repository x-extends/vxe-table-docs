<template>
  <div>
    <CodeLight path="global/renderer/table/filter/myFilterContent/Demo1" :extra-imports="['./DemoFilterContent.vue','./demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现一个显示列表的筛选-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableFilterMyFilterContent')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/filter/myFilterContent/Demo2" :extra-imports="['./DemoFilterContent.vue','./demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableFilterMyFilterContentD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
