<template>
  <div>
    <CodeLight path="grid/filter/footer/Demo1">
      <template #tip>
        <!--实现表尾合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterFooter')">
          <div>使用 <ApiLink name="grid" prop="footer-data" /> 来实现表尾合计。</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/filter/footer/Demo2">
      <template #tip>
        <!--实现表尾合计-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridFilterFooterD21')">
          <div>旧方式，通过 <ApiLink name="grid" prop="footer-method" /> 来实现表尾合计</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
