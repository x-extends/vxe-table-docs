<template>
  <div>
    <CodeLight path="table/toolbar/template/toolPrefix/Demo1">
      <template #tip>
        <!--自定义右侧前缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarTemplateToolPrefix')">
          <div>通过插槽在工具栏右侧工具前添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
