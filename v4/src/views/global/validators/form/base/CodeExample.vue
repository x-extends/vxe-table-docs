<template>
  <div>
    <CodeLight path="global/validators/form/base/Demo1" :extra-imports="['./demo1.form.validators.ts']">
      <template #tip>
        <!--表单项校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalValidatorsFormBase')">
          <div>基础使用</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/validators/form/base/Demo2" :extra-imports="['./demo1.form.validators.ts']">
      <template #tip>
        <!--配置式使用-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalValidatorsFormBaseD21')">
          <div>演示 <ApiLink name="form" /> 的配置式使用</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
