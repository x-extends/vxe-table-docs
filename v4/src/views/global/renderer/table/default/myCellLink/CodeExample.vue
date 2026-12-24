<template>
  <div>
    <CodeLight path="global/renderer/table/default/myCellLink/Demo1" :extra-imports="['./DemoCellLink.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现单元格超链接-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableDefaultMyLink')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myCellLink/Demo2" :extra-imports="['./DemoCellLink.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultMyCellLinkD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
