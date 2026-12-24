<template>
  <div>
    <CodeLight path="grid/sort/defaultSort/Demo1">
      <template #tip>
        <!--设置默认排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortDefaultSort')">
          <div>通过配置 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="defaultSort" /> 设置默认排序列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
