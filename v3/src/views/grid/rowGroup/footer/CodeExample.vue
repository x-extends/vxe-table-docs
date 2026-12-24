<template>
  <div>
    <CodeLight path="grid/rowGroup/footer/Demo1">
      <template #tip>
        <!--表尾合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupFooter')">
          <div>通过 <ApiLink name="column" prop="agg-func" /> 和 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="calcValuesMethod" /> 自定义列的统计值后进行表尾合计</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/footer/Demo2">
      <template #tip>
        <!--表尾合计-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupFooterD21')">
          <div>将所有数据合并为一组，通过分组行的统计值实现合计展示</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
