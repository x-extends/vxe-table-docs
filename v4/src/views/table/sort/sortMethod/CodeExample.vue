<template>
  <div>
    <CodeLight path="table/sort/sortMethod/Demo1">
      <template #tip>
        <!--自定义排序方法-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortSortMethod')">
          <div>配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="sortMethod" /> 自定义排序，排序逻辑完全自定义实现，非常灵活的实现自定义排序逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
