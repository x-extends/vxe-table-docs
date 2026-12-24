<template>
  <div>
    <CodeLight path="grid/template/sort/Demo1">
      <template #tip>
        <!--自定义排序按钮模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridTemplateSort')">
          <div>表头排序按钮模板，使用插槽 <ApiLink name="column" prop="sort" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/template/sort/Demo2">
      <template #tip>
        <!--自定义排序按钮模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridTemplateSortD21')">
          <div>使用 JSX <ApiLink name="column" prop="sort" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
