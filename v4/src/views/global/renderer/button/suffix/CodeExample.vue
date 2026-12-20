<template>
  <div>
    <CodeLight path="global/renderer/button/suffix/Demo1" :extra-imports="['./demo1.button.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="后缀图标">
          <div>演示 <ApiLink name="button" /> 的后缀图标</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
