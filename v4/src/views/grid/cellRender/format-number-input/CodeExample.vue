<template>
  <div>
    <CodeLight path="grid/cellRender/format-number-input/Demo1">
      <template #tip>
        <!--FormatNumberInput 格式化数值-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridCellRenderFormatNumberInput')">
          <div>FormatNumberInput 格式化数字, { name: 'FormatNumberInput', showNegativeStatus: boolean, props: {} }</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridCellRenderFormatNumberInputD12')">
          <div>需要注意只要特定的控件才支持自动显示负数标红</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
