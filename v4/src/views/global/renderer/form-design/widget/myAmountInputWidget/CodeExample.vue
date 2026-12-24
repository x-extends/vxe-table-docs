<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myAmountInputWidget/Demo1"
      :extra-imports="['./demoFormDesignAmountInputWidget.ts', './DemoFormDesignAmountInputWidgetProps.vue', './DemoFormDesignAmountInputWidgetView.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--金额输入-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyAmountInputWidget')">
          <div>演示 <ApiLink name="form-design" /> 的数值输入控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
