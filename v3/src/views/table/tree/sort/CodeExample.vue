<template>
  <div>
    <CodeLight path="table/tree/sort/Demo1">
      <template #tip>
        <!--树形排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTreeSort')">
          <div>树结构表格支持列头排序，排序后保持树层级结构</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/tree/sort/Demo2">
      <template #tip>
        <!--树结构-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTreeSortD21')">
          <div>树结构表格结合 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="remote" /> 实现服务端排序</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
