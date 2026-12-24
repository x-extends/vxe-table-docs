<template>
  <div>
    <CodeLight path="table/template/title/Demo1">
      <template #tip>
        <!--自定义表头标题模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableTemplateTitle')">
          <div>表头标题模板，使用插槽 <ApiLink name="column" prop="title" /> 来自定义模板</div>
        </vxe-tip>
        <!--标题-->
        <vxe-tip status="success" :title="$t('app.compTips.tableTemplateTitleD12')">
          <div>标题插槽用于自定义标题，与内置列头功能共存</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/template/title/Demo2">
      <template #tip>
        <!--分组列-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableTemplateTitleD21')">
          <div>分组列头使用 <code>#title</code> 插槽自定义标题内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
