<template>
  <div>
    <CodeLight path="table/tree/expand/Demo1">
      <template #tip>
        <!--同时使用展开行-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeExpand')">
          <div>树表格与展开行同时使用时，可分别展开树节点与展开行内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
