<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/mySelectWidget/Demo1"
      :extra-imports="['./demoFormDesignSelectWidget.ts', './DemoFormDesignSelectWidgetView.vue', './DemoFormDesignSelectWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--下拉框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMySelectWidget')">
          <div>本示例创建了一个下拉框框控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
