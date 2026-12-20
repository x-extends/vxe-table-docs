<template>
  <div>
    <CodeLight path="global/validators/form/base/Demo1" :extra-imports="['./demo1.form.validators.ts']">
      <template #tip>
        <vxe-tip status="primary" title="实现一个输入框">
          <div>基础使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/validators/form/base/Demo2" :extra-imports="['./demo1.form.validators.ts']">
      <template #tip>
        <vxe-tip status="primary" title="配置式使用">
          <div>演示 <ApiLink name="form" /> 的配置式使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
