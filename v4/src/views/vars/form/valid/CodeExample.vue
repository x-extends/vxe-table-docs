<template>
  <div>
    <CodeLight path="vars/form/valid/Demo1">
      <template #tip>
        <!--校验提示框-->
        <vxe-tip status="primary" :title="$t('app.compMenu.cssVarFormValid')">
          <div>可以通过 css 变量修改表单校验提示框的样式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
