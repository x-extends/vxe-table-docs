<template>
  <div>
    <CodeLight path="grid/validate/rules/Demo1">
      <template #tip>
        <!--校验规则配置-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridValidateRules')">
          <div>单元格编辑场景下通过 <ApiLink name="grid" prop="edit-rules" /> 配置校验规则</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/validate/rules/Demo2">
      <template #tip>
        <!--行编辑的校验-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridValidateRulesD21')">
          <div>行编辑场景下通过 <ApiLink name="grid" prop="edit-rules" /> 配置校验规则</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
