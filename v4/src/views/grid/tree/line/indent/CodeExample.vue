<template>
  <div>
    <CodeLight path="grid/tree/line/indent/Demo1">
      <template #tip>
        <vxe-tip status="primary" title="通过 css 变量来全局设置">
          <div>通过 CSS 变量 <code>--vxe-ui-table-tree-node-indent</code> 全局设置树节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/tree/line/indent/Demo2">
      <template #tip>
        <vxe-tip status="primary" title="节点缩进">
          <div>配合 <ApiLink name="grid" prop="tree-config" />.<ApiLink name="table" prop="indent" /> 来设置节点缩进</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
