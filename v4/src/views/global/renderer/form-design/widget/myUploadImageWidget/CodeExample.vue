<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/widget/myUploadImageWidget/Demo1"
      :extra-imports="['./demoFormDesignUploadImageWidget.ts', './DemoFormDesignUploadImageWidgetView.vue', './DemoFormDesignUploadImageWidgetProps.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--上传图片-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignWidgetMyUploadImageWidget')">
          <div>演示 <ApiLink name="form-design" /> 的上传图片控件</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
