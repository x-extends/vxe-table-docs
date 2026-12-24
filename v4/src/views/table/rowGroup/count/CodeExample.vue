<template>
  <div>
    <CodeLight path="table/rowGroup/count/Demo1">
      <template #tip>
        <!--显示多列合计-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupCount')">
          <div>通过 <ApiLink name="column" prop="aggFunc" /> 和 <ApiLink name="table" prop="aggregate-config" />.<ApiLink name="table" prop="calcValuesMethod" /> 自定义列的统计值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/rowGroup/count/Demo2">
      <template #tip>
        <!--格式化显示内容-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableRowGroupCountD21')">
          <div>通过 <ApiLink name="table" prop="aggregate-config" />.<ApiLink name="table" prop="formatValuesMethod" /> 格式化显示的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
