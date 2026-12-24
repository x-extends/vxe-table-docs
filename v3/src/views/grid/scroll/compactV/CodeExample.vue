<template>
  <div>
    <CodeLight path="grid/scroll/compactV/Demo1">
      <template #tip>
        <!--紧凑型单元格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollCompactV')">
          <div>通过 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="height" /> 和 <ApiLink name="grid" prop="cell-config" />.<ApiLink name="grid" prop="padding" /> 来修改默认单元格高度和边距</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridScrollCompactVD12')">
          <div>渲染量限制：支持纵向可视区最大60行（总最大30万行），横向可视区最大40列（总最大3万列）</div>
          <div>可视区数量是指实际渲染的单元格数量（行*列=单元格数量）。</div>
          <div>流畅度说明：</div>
          <div>小于160（极致流畅）</div>
          <div>小于400（流畅）</div>
          <div>大于400（影响流畅度）</div>
          <div>大于600（影响卡顿）</div>
          <div>大于1400（严重卡顿）</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollCompactVD13')">
          <div>对于查看列表，建议单元格高度最低不应该低于22px，否则将会导致无法适配标准布局。默认行高为 22px，当低于 22px 时，还需要同时修改默认行高。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
