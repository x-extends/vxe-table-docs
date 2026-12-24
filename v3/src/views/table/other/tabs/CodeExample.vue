<template>
  <div>
    <CodeLight path="table/other/tabs/Demo1">
      <template #tip>
        <!--在页签中使用-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableOtherTabs')">
          <div>在页签中切换表格，多个表格实例互不影响</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
