<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myDatePickerWidget/Demo1"
      :extra-imports="['./demoFormDesignDatePickerWidget.ts', './DemoFormDesignDatePickerWidgetView.vue', './DemoFormDesignDatePickerWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--日期选择-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyDatePickerWidget')">
          <div>演示 <ApiLink name="form-design" /> 的日期选择控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
