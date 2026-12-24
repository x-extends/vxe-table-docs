<template>
  <div>
    <CodeLight path="grid/scroll/autoRowHeight/Demo1">
      <template #tip>
        <!--自适应行高-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridScrollAutoRowHeight')">
          <div>启用虚拟滚动后默认支持自适应行高，可以通过 <ApiLink name="grid" prop="show-overflow" />=false 关闭自适应行高。</div>
        </vxe-tip>
        <!--补充说明-->
        <vxe-tip status="success" :title="$t('app.compTips.gridScrollAutoRowHeightD12')">
          <div>由于未加载的行是无法知道行高的。虚拟算法原理是估算虚拟行的行高，通过已渲染的行来纠正行高值。只有当所有数据被查看过一次之后才能达到和同等行高一样的效果。否则快速拉动滚动时会出现鼠标偏移，效果上会比同等行高略差。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
