<template>
  <div>
    <CodeLight path="grid/tree/expand/Demo1">
      <template #tip>
        <!--同时使用展开行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeExpand')">
          <div>通过 <ApiLink name="grid" prop="tree-config" /> 开启树表格，同时配置展开列，实现树节点与展开行同时使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
