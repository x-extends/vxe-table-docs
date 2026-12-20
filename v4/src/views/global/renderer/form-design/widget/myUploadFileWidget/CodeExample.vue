<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myUploadFileWidget/Demo1"
      :extra-imports="['./demoFormDesignUploadFileWidget.ts', './DemoFormDesignUploadFileWidgetView.vue', './DemoFormDesignUploadFileWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <vxe-tip status="primary" title="上传附件控件">
          <div>演示 <ApiLink name="form-design" /> 的上传附件控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
