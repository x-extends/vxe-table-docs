<template>
  <div>
    <CodeLight path="table/validate/validateField/Demo1">
      <template #tip>
        <!--校验指定单元格-->
        <vxe-tip status="primary" :title="$t('app.compMenu.tableValidateValidateField')">
          <div>通过调用 validateField 校验指定的单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="table/validate/validateField/Demo2">
      <template #tip>
        <!--校验指定单元格-->
        <vxe-tip status="primary" :title="$t('app.compTips.tableValidateValidateFieldD21')">
          <div>通过调用 fullValidateField 批量校验的单元格</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
