<template>
  <div>
    <CodeLight path="grid/scroll/hv/Demo1">
      <template #tip>
        <!--纵向和横向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollHV')">
          <div>通过 virtual-y-config.enabled 与 virtual-x-config.enabled 同时开启。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridScrollHvD12')">
          <div>理论上限：纵向最大可以支持 30w 行，横向平均上限支持 8w 列（最大上限 20w 列）。当 gt 为 0 时为总是启用。</div>
          <div>渲染量限制：支持纵向可视区最大60行（总最大30万行），横向可视区最大40列（总最大3万列）</div>
          <div>可视区数量是指实际渲染的单元格数量（行*列=单元格数量）。</div>
          <div>流畅度说明：</div>
          <div>小于160（极致流畅）</div>
          <div>小于400（流畅）</div>
          <div>大于400（影响流畅度）</div>
          <div>大于600（影响卡顿）</div>
          <div>大于1400（严重卡顿）</div>
        </vxe-tip>
        <!--同时纵向与横向虚拟滚动-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollHvD13')">
          <div>如果同时加载超大量行与列，需要大内存与更长的预加载时间</div>
        </vxe-tip>
      </template>

      <template #describe>
        <pre>
          <pre-code>
            | Arrow Up ↑ | 匀速向上滚动数据 |
            | Arrow Down ↓ | 匀速向下滚动数据 |
            | Arrow Left ← | 匀速向左滚动数据 |
            | Arrow Right → | 匀速向右滚动数据 |
            | Page Up | 向上翻页滚动 |
            | Page Down | 向下翻页滚动 |
            | Spacebar | 翻页滚动 |
            | Home | 滚动到顶部 |
            | End | 滚动到底部 |
          </pre-code>
        </pre>
      </template>
    </CodeLight>
  </div>
</template>
