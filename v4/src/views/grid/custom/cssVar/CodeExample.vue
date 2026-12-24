<template>
  <div>
    <CodeLight path="grid/custom/cssVar/Demo1">
      <template #tip>
        <!--通过样式设置列宽-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCustomCssVar')">
          <div>通过 css 变量来设置每一列的宽度，只对弹窗模式有效</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
