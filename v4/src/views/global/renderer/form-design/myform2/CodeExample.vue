<template>
  <div>
    <CodeLight
      path="global/renderer/form-design/myform2/Demo1"
      :extra-imports="['./demo1.form-design.data.ts', './DemoDesignMyForm2Setting.vue', './demo1.form-design.renderer.tsx']"
    >
      <template #tip>
        <!--自定义表单2-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererFormDesignMyform2')">
          <div>通过 <ApiLink name="form-design" prop="form-render" /> 可以针对不同业务场景创建不同的表单，比如桌面端，移动端，小程序等，当然也可以一套表单适配多端</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
