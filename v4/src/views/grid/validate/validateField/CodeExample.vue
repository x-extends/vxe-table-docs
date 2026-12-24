<template>
  <div>
    <CodeLight path="grid/validate/validateField/Demo1">
      <template #tip>
        <!--校验指定单元格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.gridValidateValidateField')">
          <div>通过调用 validateField 校验指定的单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="grid/validate/validateField/Demo2">
      <template #tip>
        <!--校验指定单元格-->
        <vxe-tip status="primary" :title="$t('app.compTips.gridValidateValidateFieldD21')">
          <div>通过调用 fullValidateField 批量校验的单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
