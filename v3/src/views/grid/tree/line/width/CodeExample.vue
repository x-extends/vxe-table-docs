<template>
  <div>
    <CodeLight path="grid/tree/line/width/Demo1">
      <template #tip>
        <!--线宽度-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeLineWidth')">
          <div>通过 CSS 变量 <code>--vxe-ui-table-tree-node-line-width</code> 全局设置树节点连接线宽度</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
