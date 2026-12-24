<template>
  <div>
    <CodeLight path="table/sort/sortType/Demo1">
      <template #tip>
        <!--设置值的类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortSortType')">
          <div>配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="sort-type" /> 来自定义类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
