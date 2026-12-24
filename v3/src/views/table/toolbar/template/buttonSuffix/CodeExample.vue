<template>
  <div>
    <CodeLight path="table/toolbar/template/buttonSuffix/Demo1">
      <template #tip>
        <!--自定义左侧后缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarTemplateButtonSuffix')">
          <div>通过插槽在工具栏左侧按钮后添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
