<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myUploadFileWidget/Demo1"
      :extra-imports="['./demoFormDesignUploadFileWidget.ts', './DemoFormDesignUploadFileWidgetView.vue', './DemoFormDesignUploadFileWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--上传附件-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyUploadFileWidget')">
          <div>演示 <ApiLink name="form-design" /> 的上传附件控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
