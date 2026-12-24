<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myTextareaWidget/Demo1"
      :extra-imports="['./demoFormDesignTextareaWidget.ts', './DemoFormDesignTextareaWidgetProps.vue', './DemoFormDesignTextareaWidgetView.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--多行输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyTextareaWidget')">
          <div>本示例创建了一个多行输入框控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
