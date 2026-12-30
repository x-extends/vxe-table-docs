<template>
  <div>
    <CodeLight path="grid/scroll/fixed/Demo1">
      <template #tip>
        <!--冻结列 + 复杂渲染-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollFixed')">
          <div>冻结列是影响卡顿的最大因素，建议避免同时开启左右两边冻结列</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridScrollFixedD12')">
          <div>理论上限：纵向最大可以支持 30w 行，当 <ApiLink name="grid" prop="gt" /> 为 0 时为总是启用。</div>
          <div>可视区数量是指实际渲染的单元格数量（行*列=单元格数量）。</div>
          <div>流畅度说明：</div>
          <div>小于160（极致流畅）</div>
          <div>小于400（流畅）</div>
          <div>大于400（影响流畅度）</div>
          <div>大于600（影响卡顿）</div>
          <div>大于1400（严重卡顿）</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
