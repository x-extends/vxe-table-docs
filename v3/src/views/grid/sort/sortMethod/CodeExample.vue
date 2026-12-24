<template>
  <div>
    <CodeLight path="grid/sort/sortMethod/Demo1">
      <template #tip>
        <!--自定义排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortSortMethod')">
          <div>配置 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="sortMethod" /> 自定义排序，排序逻辑完全自定义实现，非常灵活的实现自定义排序逻辑</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
