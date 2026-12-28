<template>
  <div>
    <CodeLight path="table/validate/mode/Demo1">
      <template #tip>
        <!--校验模式-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateMode')">
          <div>校验失败时只显示单个错误提示，为默认校验模式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/mode/Demo2">
      <template #tip>
        <!--同时多个错误提示模式-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableValidateModeD21')">
          <div>通过设置 <ApiLink name="table" prop="valid-config" />.<ApiLink name="table" prop="msgMode" />='full' 设置为同时多个错误提示模式，调用 fullValidate 方法校验，用法是一样的。</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
