<template>
  <div>
    <CodeLight path="table/template/footer/Demo1">
      <template #tip>
        <!--自定义表尾模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateFooter')">
          <div>表尾单元格模板，使用插槽 <ApiLink name="column" prop="footer" /> 来自定义模板</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
