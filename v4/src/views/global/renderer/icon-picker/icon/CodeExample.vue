<template>
  <div>
    <CodeLight path="global/renderer/icon-picker/icon/Demo1" :extra-imports="['./demo1.icon-picker.renderer.tsx']">
      <template #tip>
        <!--选项图标-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalRendererIconPickerIcon')">
          <div>演示 <ApiLink name="icon-picker" /> 的选项图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
