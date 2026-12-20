<template>
  <div>
    <CodeLight path="global/renderer/form/item/myItemAmount/Demo1" :extra-imports="['./DemoFormItemAmount.vue', './demo1.form.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="实现一个金额输入">
          <div>基础使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/renderer/form/item/myItemAmount/Demo2" :extra-imports="['./DemoFormItemAmount.vue', './demo1.form.renderer.tsx']">
      <template #tip>
        <vxe-tip status="primary" title="配置式使用">
          <div>演示 <ApiLink name="form" /> 的配置式使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
