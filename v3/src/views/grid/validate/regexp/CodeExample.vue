<template>
  <div>
    <CodeLight path="grid/validate/regexp/Demo1">
      <template #tip>
        <!--正则校验规则-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridValidateRegexp')">
          <div>在 <ApiLink name="grid" prop="edit-rules" /> 中通过 <code>pattern</code> 配置正则表达式进行校验</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
