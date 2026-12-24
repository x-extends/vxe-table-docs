<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myInputWidget/Demo1"
      :extra-imports="['./demoFormDesignInputWidget.tsx', './DemoFormDesignInputWidgetView.vue', './DemoFormDesignInputWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--单行输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyInputWidget')">
          <div>本示例创建了一个输入框控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
