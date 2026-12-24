<template>
  <div>
    <CodeLight path="table/expand/childTable/Demo1">
      <template #tip>
        <!--实现展开子表格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableExpandChildTable')">
          <div>展开行中嵌套子表格，展示主从数据</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
