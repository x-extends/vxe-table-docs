<template>
  <div>
    <CodeLight path="table/rowGroup/template/groupContent/Demo1">
      <template #tip>
        <!--自定义分组列内容模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableRowGroupTemplateGroupContent')">
          <div>通过 <ApiLink name="column" prop="group-content" /> 来自定义分组内容模版</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
