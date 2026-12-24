<template>
  <div>
    <CodeLight path="grid/rowGroup/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupFixed')">
          <div>行分组与冻结列同时使用，左侧冻结分组姓名列，右侧冻结地址列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
