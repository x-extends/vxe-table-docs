<template>
  <div>
    <CodeLight path="grid/scroll/fixed/Demo1">
      <template #tip>
        <!--冻结列 + 复杂渲染-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollFixed')">
          <div>冻结列是影响卡顿的最大因素，建议避免同时开启左右两边冻结列</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollFixedD12')">
          <div>渲染的流畅度取决于渲染量，当渲染量太多复杂时就会卡，具体由单元格渲染。计算逻辑等因素影响</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
