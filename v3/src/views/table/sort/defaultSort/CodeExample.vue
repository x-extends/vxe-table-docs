<template>
  <div>
    <CodeLight path="table/sort/defaultSort/Demo1">
      <template #tip>
        <!--设置默认排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortDefaultSort')">
          <div>通过配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="defaultSort" /> 设置默认排序列</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
