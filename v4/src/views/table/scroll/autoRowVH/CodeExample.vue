<template>
  <div>
    <CodeLight path="table/scroll/autoRowVH/Demo1" preview-path="/resource/docsImg/table_scroll_auto_row_vh.gif">
      <template #tip>
        <!--自适应行高 + 纵向和横向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollAutoRowVH')">
          <div>同时开启纵向与横向虚拟滚动与自定义行高</div>
        </vxe-tip>
        <!--自适应行高 + 纵向和横向注意事项-->
        <vxe-tip status="error" :title="$t('app.compTips.tableScrollAutoRowVHD12')">
          <div>如果列较多的情况下 table 的性能很差的，应该使用最高性能的 grid</div>
          <div>需要注意动态行高与横向虚拟滚动同时使用时，由于其他被卷去的单元格是不渲染，当滑动到可视区就会被渲染，这时可能由于后面的单元格比前面的单元格高一些，就会有一种单元格突然变高的特性</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
