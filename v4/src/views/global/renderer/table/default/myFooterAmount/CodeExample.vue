<template>
  <div>
    <CodeLight path="global/renderer/table/default/myFooterAmount/Demo1" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--实现表尾金额格式化-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererTableDefaultMyFooterAmount')">
          <div>Table 使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/table/default/myFooterAmount/Demo2" :extra-imports="['./demo1.table.renderer.tsx']">
      <template #tip>
        <!--Grid 使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalRendererTableDefaultMyFooterAmountD21')">
          <div>演示在 <ApiLink name="grid" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
