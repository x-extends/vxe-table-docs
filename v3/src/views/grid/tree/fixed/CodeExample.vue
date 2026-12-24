<template>
  <div>
    <CodeLight path="grid/tree/fixed/Demo1">
      <template #tip>
        <!--冻结列-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTreeFixed')">
          <div>树表格与冻结列同时使用，左侧冻结序号列和姓名列，右侧冻结日期列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
