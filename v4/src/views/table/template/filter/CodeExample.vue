<template>
  <div>
    <CodeLight path="table/template/filter/Demo1">
      <template #tip>
        <!--自定义筛选模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateFilter')">
          <div>筛选模板，使用插槽 <ApiLink name="column" prop="filter" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
