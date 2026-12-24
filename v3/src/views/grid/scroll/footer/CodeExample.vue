<template>
  <div>
    <CodeLight path="grid/scroll/footer/Demo1">
      <template #tip>
        <!--使用表尾-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollFooter')">
          <div>同时开启纵向与横向虚拟滚动，并通过 <ApiLink name="grid" prop="show-footer" /> 和 <ApiLink name="grid" prop="footer-data" /> 显示表尾数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
