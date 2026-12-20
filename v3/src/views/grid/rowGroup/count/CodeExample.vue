<template>
  <div>
    <CodeLight path="grid/rowGroup/count/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="多列合计">
          <div>通过 <ApiLink name="column" prop="aggFunc" /> 和 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="calcValuesMethod" /> 自定义列的统计值</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/count/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="显示多列合计">
          <div>通过 <ApiLink name="grid" prop="aggregate-config" />.<ApiLink name="grid" prop="formatValuesMethod" /> 格式化显示的内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
