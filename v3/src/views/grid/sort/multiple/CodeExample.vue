<template>
  <div>
    <CodeLight path="grid/sort/multiple/Demo1">
      <template #tip>
        <!--多字段排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridSortMultiple')">
          <div>配置 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="multiple" /> 启用多字段排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/sort/multiple/Demo2">
      <template #tip>
        <!--多字段排序-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridSortMultipleD21')">
          <div>如果启用排序字段的先后顺序功能，可以通过 <ApiLink name="grid" prop="sort-config" />.<ApiLink name="grid" prop="chronological" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
