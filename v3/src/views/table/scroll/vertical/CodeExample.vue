<template>
  <div>
    <CodeLight path="table/scroll/vertical/Demo1">
      <template #tip>
        <!--纵向虚拟滚动-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollVertical')">
          <div>通过 <ApiLink name="table" prop="virtual-y-config" />.<ApiLink name="table" prop="enabled" /> 与 <ApiLink name="table" prop="virtual-y-config" />.<ApiLink name="table" prop="gt" /> 组合开启，其中 <ApiLink name="table" prop="enabled" /> 为总开关，<ApiLink name="table" prop="gt" /> 是指当总行数大于指定行数时自动开启。</div>
        </vxe-tip>
        <!--纵向虚拟滚动-->
        <vxe-tip status="success" :title="$t('app.compTips.tableScrollVerticalD12')">
          <div>理论上限：纵向最大可以支持 30w 行，当 <ApiLink name="table" prop="gt" /> 为 0 时为总是启用。</div>
          <div>渲染量限制：支持纵向可视区最大60行（总最大30万行），横向可视区最大40列（总最大3万列）</div>
          <div>可视区数量是指实际渲染的单元格数量（行*列=单元格数量）。<br>流畅度说明：<br>小于160（极致流畅）<br>小于400（流畅）<br>大于400（影响流畅度）<br>大于600（影响卡顿）<br>大于1400（严重卡顿）</div>
        </vxe-tip>
        <!--小提示-->
        <vxe-tip status="error" :title="$t('app.compTips.tableScrollVerticalD13')">
          <div>启用纵向虚拟滚动，建议开启 <ApiLink name="table" prop="show-overflow" /> 获得最高渲染性能</div>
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
