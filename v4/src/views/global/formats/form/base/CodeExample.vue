<template>
  <div>
    <CodeLight path="global/formats/form/base/Demo1" :extra-imports="['./demo1.form.formats.ts']">
      <template #tip>
        <vxe-tip status="primary" title="Form 使用方法">
          <div>演示在 <ApiLink name="form" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
