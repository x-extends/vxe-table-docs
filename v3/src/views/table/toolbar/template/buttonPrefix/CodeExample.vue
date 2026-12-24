<template>
  <div>
    <CodeLight path="table/toolbar/template/buttonPrefix/Demo1">
      <template #tip>
        <!--自定义左侧前缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableToolbarTemplateButtonPrefix')">
          <div>通过插槽在工具栏左侧按钮前添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
