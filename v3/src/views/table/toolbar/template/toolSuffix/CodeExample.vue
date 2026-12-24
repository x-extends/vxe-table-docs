<template>
  <div>
    <CodeLight path="table/toolbar/template/toolSuffix/Demo1">
      <template #tip>
        <!--自定义右侧后缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarTemplateToolSuffix')">
          <div>通过插槽在工具栏右侧工具后添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
