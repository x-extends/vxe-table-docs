<template>
  <div>
    <CodeLight path="grid/toolbar/template/buttonPrefix/Demo1">
      <template #tip>
        <!--自定义左侧前缀模板-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridToolbarTemplateButtonPrefix')">
          <div>通过插槽在工具栏左侧按钮前添加自定义内容</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
