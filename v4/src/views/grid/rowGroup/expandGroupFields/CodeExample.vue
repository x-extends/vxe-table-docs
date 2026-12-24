<template>
  <div>
    <CodeLight path="grid/rowGroup/expandGroupFields/Demo1">
      <template #tip>
        <!--默认展开-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupExpandGroupFields')">
          <div>通过设置 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="expandGroupFields" /> 属性默认展开指定分组行字段</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridRowGroupExpandGroupFieldsD12')">
          <div>当数据未加载时，会在首次加载数据时触发 expandGroupFields 默认展开，非首次情况下通过调用 <ApiLink name="grid" prop="setRowGroupExpand" /> 或 <ApiLink name="grid" prop="setRowGroupExpandByField" /> 方法展开</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/expandGroupFields/Demo2">
      <template #tip>
        <!--默认展开-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupExpandGroupFieldsD21')">
          <div>通过设置 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="expandAll" /> 属性默认展开全部分组行</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
