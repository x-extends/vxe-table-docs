<template>
  <div>
    <CodeLight path="table/tree/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeFixed')">
          <div>树结构表格结合冻结列使用，横向滚动时固定列保持可见</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
