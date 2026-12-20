<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/mySelectWidget/Demo1"
      :extra-imports="['./demoFormDesignSelectWidget.ts', './DemoFormDesignSelectWidgetView.vue', './DemoFormDesignSelectWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <vxe-tip status="primary" title="下拉框控件">
          <div>本示例创建了一个下拉框框控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
