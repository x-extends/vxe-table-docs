<template>
  <div>
    <CodeLight path="grid/rowGroup/count/Demo1">
      <template #tip>
        <!--显示多列合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupCount')">
          <div>通过 <ApiLink name="column" prop="agg-func" /> 和 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="calcValuesMethod" /> 自定义列的统计值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/count/Demo2">
      <template #tip>
        <!--显示多列合计-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupCountD21')">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="formatValuesMethod" /> 格式化显示的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
