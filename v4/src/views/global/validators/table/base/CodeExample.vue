<template>
  <div>
    <CodeLight path="global/validators/table/base/Demo1" :extra-imports="['./demo1.table.validators.ts']">
      <template #tip>
        <!--单元格校验-->
        <vxe-tip status="primary" :title="$t('app.compMenu.globalValidatorsTableBase')">
          <div>演示在 <ApiLink name="table" /> 中的使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>

    <CodeLight path="global/validators/table/base/Demo2" :extra-imports="['./demo1.table.validators.ts']">
      <template #tip>
        <!--Grid 使用方式-->
        <vxe-tip status="primary" :title="$t('app.compTips.globalValidatorsTableBaseD21')">
          <div>演示 <ApiLink name="table" /> 的Grid 使用方式</div>
        </vxe-tip>
      </template>
    </CodeLight>
  </div>
</template>
