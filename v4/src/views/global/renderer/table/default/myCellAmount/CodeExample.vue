<template>
  <div>
    <CodeLight path="global/renderer/table/default/myCellAmount/Demo1" :extra-imports="['./DemoCellAmount.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现单元格金额格式化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableDefaultMyAmount')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myCellAmount/Demo2" :extra-imports="['./DemoCellAmount.vue', './demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultMyCellAmountD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
