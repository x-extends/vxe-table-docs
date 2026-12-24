<template>
  <div>
    <CodeLight path="global/renderer/table/default/myCellStyle/Demo1" :extra-imports="['./DemoCellStyle.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--同时使用 formatter-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableDefaultMyCellStyle')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myCellStyle/Demo2" :extra-imports="['./DemoCellStyle.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultMyCellStyleD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
