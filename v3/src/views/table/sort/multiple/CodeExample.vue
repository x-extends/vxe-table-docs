<template>
  <div>
    <CodeLight path="table/sort/multiple/Demo1">
      <template #tip>
        <!--多字段排序-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableSortMultiple')">
          <div>配置 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="multiple" /> 启用多字段排序</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/sort/multiple/Demo2">
      <template #tip>
        <!--排序字段的先后顺序功能-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableSortMultipleD21')">
          <div>如果启用排序字段的先后顺序功能，可以通过 <ApiLink name="table" prop="sort-config" />.<ApiLink name="table" prop="chronological" /> 设置</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
