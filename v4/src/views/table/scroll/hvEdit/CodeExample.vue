<template>
  <div>
    <CodeLight path="table/scroll/hvEdit/Demo1">
      <template #tip>
        <!--可编辑 + 纵向和横向-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableScrollHVEdit')">
          <div>同时开启纵向与横向虚拟滚动，并支持单元格编辑与增删行</div>
        </vxe-tip>
        <!--同时纵向与横向虚拟滚动-->
        <vxe-tip status="error" :title="$t('app.compTips.tableScrollHvEditD12')">
          <div>如果列较多的情况下 table 的性能很差的，应该使用最高性能的 grid</div>
          <div>如果同时加载超大量行与列，需要大内存与更长的预加载时间</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
