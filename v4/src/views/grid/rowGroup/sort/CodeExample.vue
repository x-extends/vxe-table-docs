<template>
  <div>
    <CodeLight path="grid/rowGroup/sort/Demo1">
      <template #tip>
        <!--分组排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridRowGroupSort')">
          <div>使用分组排序,当没有定义分组合计时，只排序子项</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/rowGroup/sort/Demo2">
      <template #tip>
        <!--分组排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridRowGroupSortD21')">
          <div>当定义分组合计时，同时排序分组合计</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
