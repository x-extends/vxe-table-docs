<template>
  <div>
    <CodeLight path="global/renderer/icon-picker/icon/Demo1" :extra-imports="['./demo1.icon-picker.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="选项图标">
          <div>演示 <ApiLink name="icon-picker" /> 的选项图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
