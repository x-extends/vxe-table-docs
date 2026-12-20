<template>
  <div>
    <CodeLight path="global/renderer/form/item/myItemUpload/Demo1" :extra-imports="['./DemoFormItemUpload.vue', './demo1.form.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="实现一个附件上传">
          <div>基础使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/form/item/myItemUpload/Demo2" :extra-imports="['./DemoFormItemUpload.vue', './demo1.form.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="配置式使用">
          <div>演示 <ApiLink name="form" /> 的配置式使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
