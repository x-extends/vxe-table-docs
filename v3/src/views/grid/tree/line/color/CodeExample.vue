<template>
  <div>
    <CodeLight path="grid/tree/line/color/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="通过 css 变量来全局设置">
          <div>通过 CSS 变量 <code>--vxe-ui-table-tree-node-line-color</code> 全局设置树节点连接线颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/line/color/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="线颜色">
          <div>还可以通过 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="table" prop="lineColor" /> 来设置连接线颜色</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
