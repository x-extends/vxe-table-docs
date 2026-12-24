<template>
  <div>
    <CodeLight path="table/rowGroup/template/groupValues/Demo1">
      <template #tip>
        <!--自定义分组列聚合数据模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupTemplateGroupValues')">
          <div>通过 <ApiLink name="column" prop="group-values" /> 来自定义分组列聚合数据模板模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
