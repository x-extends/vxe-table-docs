<template>
  <div>
    <CodeLight path="global/renderer/button/prefix/Demo1" :extra-imports="['./demo1.button.renderer.tsx']">
      <template #tip>
        <!--前缀图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererButtonPrefix')">
          <div>演示 <ApiLink name="button" /> 的前缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
