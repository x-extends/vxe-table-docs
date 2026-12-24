<template>
  <div>
    <CodeLight path="table/tree/line/color/Demo1">
      <template #tip>
        <!--线颜色-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeLineColor')">
          <div>通过 CSS 变量 <code>--vxe-ui-table-tree-node-line-color</code> 全局设置树节点连接线颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/line/color/Demo2">
      <template #tip>
        <!--连接线颜色-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeLineColorD21')">
          <div>还可以通过 <ApiLink name="table" prop="tree-config" />.<ApiLink name="table" prop="lineColor" /> 来设置连接线颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
