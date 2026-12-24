<template>
  <div>
    <CodeLight path="table/template/content/Demo1">
      <template #tip>
        <!--自定义展开行模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateContent')">
          <div>展开行模板，使用插槽 <ApiLink name="column" prop="content" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
