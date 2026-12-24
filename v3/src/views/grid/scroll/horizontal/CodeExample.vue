<template>
  <div>
    <CodeLight path="grid/scroll/horizontal/Demo1">
      <template #tip>
        <!--横向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollHorizontal')">
          <div>通过 <ApiLink name="grid" prop="virtual-x-config" />.<ApiLink name="grid" prop="enabled" /> 与 <ApiLink name="grid" prop="virtual-x-config" />.<ApiLink name="grid" prop="gt" /> 组合开启，其中 <ApiLink name="grid" prop="enabled" /> 为总开关，<ApiLink name="grid" prop="gt" /> 是指当总列数大于指定列数时自动开启。</div>
        </vxe-tip>
        <!--注意事项-->
        <vxe-tip status="warning" :title="$t('app.compTips.gridScrollHorizontalD12')">
          <div>理论上限：横向平均上限支持 8w 列（最大上限 20w 列）。当 gt 为 0 时为总是启用。</div>
          <div>可视区数量是指实际渲染的单元格数量（行*列=单元格数量）。</div>
          <div>流畅度说明：</div>
          <div>小于160（极致流畅）</div>
          <div>小于400（流畅）</div>
          <div>大于400（影响流畅度）</div>
          <div>大于600（影响卡顿）</div>
          <div>大于1400（严重卡顿）</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.gridScrollHorizontalD13')">
          <div>启用横向虚拟滚动，建议开启 <ApiLink name="grid" prop="show-header-overflow" /> 和 <ApiLink name="grid" prop="show-footer-overflow" />获得最高渲染性能</div>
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
