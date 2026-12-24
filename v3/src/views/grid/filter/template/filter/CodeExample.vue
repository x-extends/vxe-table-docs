<template>
  <div>
    <CodeLight path="grid/filter/template/filter/Demo1">
      <template #tip>
        <!--自定义筛选内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridFilterTemplateFilter')">
          <div>筛选模板，使用插槽 <ApiLink name="column" prop="filter" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/filter/template/filter/Demo2">
      <template #tip>
        <!--自定义筛选内容模板-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridFilterTemplateFilterD21')">
          <div>使用 JSX <ApiLink name="column" prop="filter" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
