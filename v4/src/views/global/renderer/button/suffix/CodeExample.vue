<template>
  <div>
    <CodeLight path="global/renderer/button/suffix/Demo1" :extra-imports="['./demo1.button.renderer.tsx']">
      <template #tip>
        <!--后缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererButtonSuffix')">
          <div>演示 <ApiLink name="button" /> 的后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
