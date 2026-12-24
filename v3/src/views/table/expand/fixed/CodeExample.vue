<template>
  <div>
    <CodeLight path="table/expand/fixed/Demo1">
      <template #tip>
        <!--使用冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandFixed')">
          <div>当与冻结列同时使用，展开内容会始终保持在可视区中。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
