<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myNumberInputWidget/Demo1"
      :extra-imports="['./demoFormDesignNumberInputWidget.ts', './DemoFormDesignNumberInputWidgetProps.vue', './DemoFormDesignNumberInputWidgetView.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--数值输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyNumberInputWidget')">
          <div>演示 <ApiLink name="form-design" /> 的数值输入控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
