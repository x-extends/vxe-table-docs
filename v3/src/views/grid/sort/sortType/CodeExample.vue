<template>
  <div>
    <CodeLight path="grid/sort/sortType/Demo1">
      <template #tip>
        <!--设置值的类型-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortSortType')">
          <div>配置 <ApiLink name="column" prop="sort-type" /> 来自定义类型</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
