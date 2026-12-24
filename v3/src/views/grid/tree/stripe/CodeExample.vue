<template>
  <div>
    <CodeLight path="grid/tree/stripe/Demo1">
      <template #tip>
        <!--斑马线样式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeStripe')">
          <div>斑马线样式，通过设置 <ApiLink name="grid" prop="stripe" /> 参数</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridTreeStripeD12')">
          <div>需要注意斑马线样式仅支持 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="grid" prop="transform" /> 平级结构</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/stripe/Demo2">
      <template #tip>
        <!--斑马线样式-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTreeStripeD21')">
          <div>使用 <ApiLink name="grid" prop="row-config" />.<ApiLink name="grid" prop="isHover" /> 属性启用 hover 行高亮</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
