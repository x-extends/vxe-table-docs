<template>
  <div>
    <CodeLight path="grid/scroll/hvEdit/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="可编辑表格">
          <div>同时开启纵向与横向虚拟滚动，并支持单元格编辑与增删行</div>
        </vxe-tip>
        <vxe-tip status="error" title="同时纵向与横向虚拟滚动">
          <div>如果同时加载超大量行与列，需要大内存与更长的预加载时间</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
